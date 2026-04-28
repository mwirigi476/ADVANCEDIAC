#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { PipelineStack } from '../lib/pipeline.stack';


const app = new cdk.App();

new PipelineStack(app, 'PipelineStack', {
  /* If you know your account/region, it's best to hardcode them here 
     to avoid environment-related errors during pipeline synthesis */
  env: { 
    account: process.env.CDK_DEFAULT_ACCOUNT, 
    region: process.env.CDK_DEFAULT_REGION 
  },
});

app.synth();
