# Shared Infra (contract)

This stack stores shared deployment contract values in SSM Parameter Store.

## What it owns

- App domain
- Hosted zone id/domain
- CloudFront certificate ARN (must be in `us-east-1`)
- ALB certificate ARN (regional)

## Deploy

```bash
cd infra
npm install

APP_DOMAIN=aws-test-project.site \
HOSTED_ZONE_ID=Z01964622LZTT5X57494Z \
HOSTED_ZONE_DOMAIN=aws-test-project.site \
CLOUDFRONT_CERTIFICATE_ARN=arn:aws:acm:us-east-1:... \
ALB_CERTIFICATE_ARN=arn:aws:acm:eu-central-1:... \
npx cdk deploy ChatSharedConfigStack
```

Optional:

- `PARAMETER_PREFIX` (default: `/chatapp`)
