export const RESUME_URL='' // put resume.pdf in public/ and set '/resume.pdf'
export const PHOTO_URL=import.meta.env.BASE_URL+'photo.jpg' // file in public/
export const links={gh:'https://github.com/Shaikmajidali',li:'https://www.linkedin.com/in/shaik-majid-ali-56984230b',full:'https://shaikmajidali.github.io/portfolio/',mail:'shaikmajidalii@gmail.com'}
const vault='https://github.com/Shaikmajidali/AWS_projects/tree/main/CloudVault'
export const skills={'Programming':'Python, Linux / Bash','Version control':'Git, GitHub','Data formats':'YAML, JSON','Compute':'EC2, EBS, Auto Scaling Groups, Launch Templates, Application Load Balancer, Target Groups, Scaling Policies, High Availability','Storage and databases':'S3, RDS, DynamoDB','Networking and security':'VPC, IAM','Monitoring':'CloudWatch Metrics, CPU Monitoring, Memory Monitoring, Alarms, EC2 Status Checks, CloudWatch Logs','Serverless and messaging':'Lambda, SNS, SQS','Infrastructure as code':'CloudFormation','Containers':'Docker, ECR, ECS'}
export const projects=[
['CloudVault: smart cloud storage','Uploads are sorted into image, video or document S3 buckets using pre-signed URLs.','EC2, API Gateway, Lambda, Python, S3, IAM','Browser > API Gateway > Lambda > Signed URL > S3',vault],
['EC2 auto scaling and load balancing','High availability and automatic scaling behind a load balancer.','EC2, Launch Templates, ALB, Target Groups, ASG','Users > Load balancer > Target group > Auto Scaling EC2'],
['CloudWatch monitoring','Tracks infrastructure health with metrics, logs and alarms.','CloudWatch, Alarms, Logs, Status Checks','EC2 > Metrics and logs > CloudWatch > Alarm'],
['Python AWS automation','Scripts that automate S3 bucket tasks.','Python, S3','Python script > AWS SDK > S3 buckets'],
['Serverless notifications','Events trigger email and SMS messages.','Lambda, SNS, Email, SMS','Event > Lambda > SNS > Email / SMS'],
['CloudFormation infrastructure','Provisions AWS resources from YAML templates.','CloudFormation, YAML','YAML template > CloudFormation stack > AWS resources'],
['Containers on AWS','Packaging and deploying an application as containers.','Docker, ECR, ECS','Dockerfile > Image > ECR > ECS service']]
export const vpc='Internet > Internet gateway > Public subnet (load balancer) > Private subnet (app, database)'
export const other=[['CodeCampus','Learning management system (final-year project)','',links.gh+'/Full-Stack-Development-Projects/tree/main/com.CodeCampus'],['College Application','Full-stack web application','First prize'],['E-Commerce Backend','Java order operations','First prize'],['Taste of Hyderabad','Food and cuisine website','Second prize']]
export const journey='Linux, Networking, Git & GitHub, Python, AWS, Docker, CI/CD, Terraform, Kubernetes, Monitoring, Security'.split(', ')
