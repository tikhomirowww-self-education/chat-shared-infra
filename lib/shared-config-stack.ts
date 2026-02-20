import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as ssm from "aws-cdk-lib/aws-ssm";

export class SharedConfigStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const requiredEnv = (name: string): string => {
      const value = process.env[name];
      if (!value) {
        throw new Error(`Missing required env for CDK deploy: ${name}`);
      }
      return value;
    };

    const parameterPrefix = process.env.PARAMETER_PREFIX ?? "/chatapp";

    const sharedValues = {
      appDomain: requiredEnv("APP_DOMAIN"),
      hostedZoneId: requiredEnv("HOSTED_ZONE_ID"),
      hostedZoneDomain: requiredEnv("HOSTED_ZONE_DOMAIN"),
      cloudFrontCertificateArn: requiredEnv("CLOUDFRONT_CERTIFICATE_ARN"),
      albCertificateArn: requiredEnv("ALB_CERTIFICATE_ARN"),
    };

    const appDomainParam = new ssm.StringParameter(this, "SharedAppDomain", {
      parameterName: `${parameterPrefix}/shared/app-domain`,
      stringValue: sharedValues.appDomain,
    });

    const hostedZoneIdParam = new ssm.StringParameter(this, "SharedHostedZoneId", {
      parameterName: `${parameterPrefix}/shared/hosted-zone-id`,
      stringValue: sharedValues.hostedZoneId,
    });

    const hostedZoneDomainParam = new ssm.StringParameter(
      this,
      "SharedHostedZoneDomain",
      {
        parameterName: `${parameterPrefix}/shared/hosted-zone-domain`,
        stringValue: sharedValues.hostedZoneDomain,
      }
    );

    const cloudFrontCertificateArnParam = new ssm.StringParameter(
      this,
      "SharedCloudFrontCertificateArn",
      {
        parameterName: `${parameterPrefix}/shared/cloudfront-certificate-arn`,
        stringValue: sharedValues.cloudFrontCertificateArn,
      }
    );

    const albCertificateArnParam = new ssm.StringParameter(
      this,
      "SharedAlbCertificateArn",
      {
        parameterName: `${parameterPrefix}/shared/alb-certificate-arn`,
        stringValue: sharedValues.albCertificateArn,
      }
    );

    new cdk.CfnOutput(this, "ParameterPrefix", {
      value: parameterPrefix,
    });

    new cdk.CfnOutput(this, "AppDomainParameter", {
      value: appDomainParam.parameterName,
    });

    new cdk.CfnOutput(this, "HostedZoneIdParameter", {
      value: hostedZoneIdParam.parameterName,
    });

    new cdk.CfnOutput(this, "HostedZoneDomainParameter", {
      value: hostedZoneDomainParam.parameterName,
    });

    new cdk.CfnOutput(this, "CloudFrontCertificateArnParameter", {
      value: cloudFrontCertificateArnParam.parameterName,
    });

    new cdk.CfnOutput(this, "AlbCertificateArnParameter", {
      value: albCertificateArnParam.parameterName,
    });
  }
}
