import { App, Tags } from 'aws-cdk-lib';
import { MediaStack } from '../lib/media-stack.js';

const app = new App();

// Account and region come from the active AWS profile (e.g. AWS_PROFILE=jcc-macro).
// Workloads live in us-east-2: the organization SCP keeps us-east-1 for global services only.
const env = {
  account: process.env.CDK_DEFAULT_ACCOUNT,
  region: process.env.CDK_DEFAULT_REGION ?? 'us-east-2',
};

new MediaStack(app, 'Portfolio-Media', { env });

Tags.of(app).add('project', 'portfolio');
