# CM Publisher IaC Handover - Speaking Script (Pramodh)

> Share the PDF on screen. Read the **Say** lines. **Show** = what to point at. Total ~15-20 min. Deeksha takes over after Layer 7 for console / CI-CD / CodePipeline / S3 APIs.

---

## 0. Opening (1 min)

**Say:** "Hi everyone. I will cover the CM Publisher infrastructure code - repo `gb_cmpublisher_6053_aws_iac`. After me, Deeksha will show the AWS console side - CI/CD, CodePipeline and the S3 read/write APIs.

The whole infra is Terraform. It is split into **7 layers**. Each layer is a separate folder and a separate Terraform Cloud workspace. We deploy them **in order**, because later layers read values from earlier ones."

**Show:** Page 1 - the flow diagram.

**Say:** "In one line: a caller hits a DNS name, which goes to a private API Gateway, then through a VPC Link to an internal ALB, then into ECS Fargate where our Spring Boot app runs behind an Envoy sidecar. Separately, acknowledgements come in through an SQS FIFO queue, and payloads are stored in S3."

---

## 1. How the repo works (1-2 min)

**Show:** Page 2 - deploy order table + "How a layer is deployed".

**Say:** "Every layer folder has `.tf` files at the top, and sub-folders `dev1`, `qa`, `pte`. Each sub-folder has only one file - `terraform.tf.json` - which just says *which TFC workspace to use*. So same code, different workspace per environment.

Workspace name pattern is `gb_6053_cm-publisher-<layer>_aws_<env>`, for example `gb_6053_cm-publisher-app_aws_dev1`. Workspace variables are `env`, `account_id`, `region`. The app layer also needs `cmpub_image_tag`, `repo_type`, `shared_account`.

Deploys run from Jenkins into Terraform Cloud, org `thehartford`. Jenkins job links are in each layer's `local.tf`."

---

## 2. Layer 1 - base (2 min)

**Show:** Base section.

**Say:** "Base is the foundation. It creates **security groups** and the **KMS key**.

Four security groups:

- **ALB SG** - allows 443 from API Gateway, from the event-trigger Lambda, and from 10.0.0.0/8 for Swagger.
- **ECS SG** - allows 443 only from the ALB.
- **API Gateway SG** - talks to the ALB on 443.
- **Event Lambda SG** - lets the event-trigger Lambda call the ALB.

KMS key is created **only in dev1**. QA and PTE reuse the same account-level key alias. That is why base in QA/PTE plans fewer resources - that's expected, not a bug."

---

## 3. Layer 2 - storage (1 min)

**Say:** "Storage creates the **ECR repositories** through Service Catalog - one snapshot repo, one release repo. Snapshot keeps 30 images, release keeps 50. Image path is `eb/snapshot/cm-publisher` or `eb/release/cm-publisher`.

Important: this runs **only for dev1**. ECR is account-level, so QA and PTE just pull from the same repos. There is no storage folder for QA or PTE."

---

## 4. Layer 3 - s3 (1-2 min)

**Say:** "S3 layer creates the CM Publisher bucket. It's versioned, encrypted with our KMS key, no object lock.

The key design point: after creating the bucket, it **publishes the bucket name and ARN into SSM Parameter Store** - `/HIG/APP-6053/<env>/cmpub/s3/bucket_name` and `bucket_arn`. The lambda and app layers read those SSM values. So we don't share Terraform state between workspaces - SSM is the contract. That is why S3 must be deployed before lambda and app."

---

## 5. Layer 4 - ssm (1-2 min)

**Say:** "SSM layer stores the **application config** as JSON in Parameter Store - `/HIG/APP-6053/<env>/cmpub/apis/env-variables`, plus one for the API Gateway authorizer.

Each env has its own file - `ssm_local_dev1.tf`, `ssm_local_qa.tf`, `ssm_local_pte.tf`. This has things like DB pool, IntHub settings, MQ settings. MQ flags are **false by default** - SQS is the active path.

If you need to change an app config value, you change it here and apply this layer, then restart the ECS service."

---

## 6. Layer 5 - lambda (2 min)

**Say:** "Lambda layer has **four Lambdas**, all Python 3.12.

Three are S3 helpers - **s3-read, s3-write, s3-delete**. They share one source file `s3_operations.py`, but each has its **own IAM role** with least privilege:

- read can only read under `cm-publisher/event-payloads/`
- write and delete only under `cm-publisher/acknowledgement-payloads/`

These are exposed through API Gateway - Deeksha will demo those APIs.

The fourth is the **event-trigger Lambda**. The IntHub EventBridge schedule calls it **every 2 minutes**. It calls `POST /cm-direct-publisher/event` on our ALB directly, inside the VPC. That starts a publish run. Retries are set to zero on purpose - the next tick in 2 minutes is the retry."

---

## 7. Layer 6 - integration (1-2 min)

**Say:** "Integration creates the **SQS FIFO queue** and its **dead-letter queue**. Name: `app-6053-<env>-1-ue1-cmpublisher-sqs.fifo`, DLQ is the same with `-dlq.fifo`.

Flow: RMB -> Integration Hub -> our local EventBridge -> this queue -> CM Publisher app. Messages are small; the full payload sits in S3 (claim-check pattern).

Settings: long polling 20 sec, visibility 5 min, 4-day retention. After **5 failed receives** a message goes to the DLQ, which keeps it 14 days. Both queues are KMS-encrypted and reject non-SSL traffic."

---

## 8. Layer 7 - app (3 min) - the big one

**Show:** App section + flow diagram again.

**Say:** "App is the main layer. It creates everything for running the service:

1. **ECS cluster** - Fargate. Our service runs one task with two containers: the Spring Boot app and an **Envoy sidecar**. Task is 1 vCPU, 2 GB. Image comes from ECR using the `cmpub_image_tag` variable.
2. **Internal ALB** - HTTPS 443, one path rule `/cm-direct-publisher/*`, health check on `/cm-direct-publisher/health`.
3. **API Gateway** - private, built from an OpenAPI spec in `src/open_api_spec.yaml`. Business routes go to the ALB through the **VPC Link**. `/s3/read`, `/s3/write`, `/s3/delete` go straight to the Lambdas. It has a **Lambda authorizer** - the auth code is in `src/auth-layer`.
4. **Custom domain + DNS** - private domain, base path `cm-direct-publisher`, and a floating CNAME `<env>-6053-pub-mn`.
5. **SSL cert** - via Service Catalog.
6. **IAM** - the ECS task role gets three policies: read our SSM config, access our S3 bucket, consume our SQS queue.

To deploy a new image, you just change `cmpub_image_tag` in the app workspace and apply."

---

## 9. Gotchas / things to know (1-2 min)

**Show:** Gotchas page.

**Say:** "A few things that will save you time:

- **Order matters** - base first, then s3 before lambda and app.
- QA/PTE **reuse ECR and KMS** from dev1 - don't try to create them again.
- ECS uses **two subnets** (zone a and b). In dev1 the zone-b subnet is **full of IPs** - ECS falls back to zone a. If a task fails with `InsufficientFreeAddressesInSubnet`, that's the reason - it's a network-team issue, not our code.
- AWS logins expire - use `aws sso login --profile dev1`.
- SSM changes need an ECS restart to be picked up."

---

## 10. Handoff to Deeksha (15 sec)

**Say:** "That's the IaC layer by layer. Any questions on the Terraform side? ... Okay, over to Deeksha - she'll show the console: CI/CD, CodePipeline, and the S3 read/write APIs."

---

## Quick answers if asked

| Question | Answer |
|---|---|
| Where is the state? | Terraform Cloud, org `thehartford`, one workspace per layer per env. |
| How do I add a new env? | Add `<env>/terraform.tf.json` in each layer, add env keys in the `local.tf` maps, create the TFC workspace and vars. |
| How do I change a config value? | Edit `iac/ssm/ssm_local_<env>.tf`, apply the ssm layer, restart ECS. |
| How do I deploy a new image? | Set `cmpub_image_tag` in the app workspace, apply the app layer. |
| Where are logs? | ECS: cluster CloudWatch log group. Lambdas: `/aws/lambda/app-6053-<env>-ue1-cmpub-*` (30 days). |
| Why is there no storage for QA/PTE? | ECR is account-level, created once in dev1. |
| What if messages pile up in the DLQ? | Check app logs, fix, then redrive from DLQ to the main queue (redrive is allowed only from the main queue). |
| Who calls POST /event? | The event-trigger Lambda, every 2 min, on the IntHub EventBridge schedule. |
