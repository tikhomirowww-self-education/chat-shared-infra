#!/usr/bin/env node
import * as cdk from "aws-cdk-lib";
import "dotenv/config";
import { SharedConfigStack } from "../lib/shared-config-stack";

const app = new cdk.App();
new SharedConfigStack(app, "ChatSharedConfigStack", {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION ?? "eu-central-1",
  },
});
