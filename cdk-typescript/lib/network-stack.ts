import * as cdk from "aws-cdk-lib";
import * as ec2 from "aws-cdk-lib/aws-ec2";
import { Construct } from "constructs";

/** Network nested stack: VPC, subnets, NAT and flow logs. */
export class NetworkNestedStack extends cdk.NestedStack {
  public readonly vpc: ec2.Vpc;

  constructor(scope: Construct, id: string, props?: cdk.NestedStackProps) {
    super(scope, id, props);

    // Pin AZs explicitly from the parent stack's concrete region: without
    // this, NestedStack.region resolves to a CloudFormation token and CDK
    // triggers an AWS API lookup for availability zones at synth time, which
    // requires configured credentials. Resolving the concrete region keeps
    // `cdk synth` fully offline and deterministic.
    const parentRegion = this.nestedStackParent?.region;
    const region =
      parentRegion && !cdk.Token.isUnresolved(parentRegion)
        ? parentRegion
        : (process.env.CDK_DEFAULT_REGION ?? "us-east-1");
    this.vpc = new ec2.Vpc(this, "SurgeVpc", {
      ipAddresses: ec2.IpAddresses.cidr("10.42.0.0/16"),
      availabilityZones: [`${region}a`, `${region}b`],
      natGateways: 1,
      subnetConfiguration: [
        { name: "public", subnetType: ec2.SubnetType.PUBLIC, cidrMask: 24 },
        {
          name: "private",
          subnetType: ec2.SubnetType.PRIVATE_WITH_EGRESS,
          cidrMask: 24,
        },
      ],
      flowLogs: {
        SurgeFlowLog: {
          destination: ec2.FlowLogDestination.toCloudWatchLogs(),
          trafficType: ec2.FlowLogTrafficType.ALL,
        },
      },
    });

    new cdk.CfnOutput(this, "VpcId", {
      value: this.vpc.vpcId,
      description: "Landing-zone VPC id",
    });
    new cdk.CfnOutput(this, "PrivateSubnetIds", {
      value: cdk.Fn.join(
        ",",
        this.vpc.privateSubnets.map((s) => s.subnetId),
      ),
      description: "Private subnet ids (EKS worker nodes)",
    });
  }
}
