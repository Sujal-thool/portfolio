import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import Card from '../components/ui/Card';

const projects = [
    {
        title: "Kubernetes Multi-Cluster Auto-Scaler",
        description: "Designed and deployed a production-grade Kubernetes setup on AWS EKS with Horizontal Pod Autoscaler (HPA) and Cluster Autoscaler. Supports zero-downtime rolling updates and traffic-based auto-scaling across multiple availability zones.",
        tags: ["Kubernetes", "AWS EKS", "Helm", "Terraform", "HPA"],
        github: "https://github.com/Sujal-thool",
        live: "#"
    },
    {
        title: "CI/CD Pipeline with Jenkins & GitHub Actions",
        description: "Built a fully automated CI/CD pipeline for a microservices application — from code commit to container build, Docker image push to ECR, and zero-downtime deployment on ECS Fargate. Integrated SonarQube for code quality gates.",
        tags: ["Jenkins", "GitHub Actions", "Docker", "AWS ECR", "AWS ECS", "SonarQube"],
        github: "https://github.com/Sujal-thool",
        live: "#"
    },
    {
        title: "Infrastructure as Code with Terraform",
        description: "Provisioned a complete AWS cloud environment using Terraform modules — including VPC, subnets, security groups, EC2 auto-scaling groups, RDS, and S3 buckets. Implemented remote state management with S3 backend and DynamoDB locking.",
        tags: ["Terraform", "AWS VPC", "EC2", "RDS", "S3", "IaC"],
        github: "https://github.com/Sujal-thool",
        live: "#"
    },
    {
        title: "Centralized Monitoring Stack (Prometheus + Grafana)",
        description: "Set up a full observability platform using Prometheus for metrics collection and Grafana for real-time dashboards. Configured alerting rules with PagerDuty integration and deployed on Kubernetes using Helm charts.",
        tags: ["Prometheus", "Grafana", "Kubernetes", "Helm", "Alerting"],
        github: "https://github.com/Sujal-thool",
        live: "#"
    },
    {
        title: "Serverless Data Pipeline on AWS",
        description: "Architected a serverless ETL pipeline using AWS Lambda, SQS, S3, and DynamoDB triggered by S3 events. Automated with EventBridge scheduler and monitored via CloudWatch metrics and alarms.",
        tags: ["AWS Lambda", "SQS", "DynamoDB", "S3", "EventBridge", "CloudWatch"],
        github: "https://github.com/Sujal-thool",
        live: "#"
    },
    {
        title: "Dockerized Microservices with API Gateway",
        description: "Containerized a Node.js microservices application using Docker Compose for local development and deployed to AWS ECS. Configured AWS API Gateway as the single entry point with rate limiting and JWT authentication.",
        tags: ["Docker", "AWS ECS", "API Gateway", "Node.js", "JWT", "Microservices"],
        github: "https://github.com/Sujal-thool",
        live: "#"
    }
];

const ProjectCard = ({ project, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
    >
        <Card className="h-full group hover:border-primary-500/50 transition-colors relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10 flex flex-col h-full">
                <h3 className="text-2xl font-bold font-display text-white mb-2 group-hover:text-primary-400 transition-colors">
                    {project.title}
                </h3>
                <p className="text-gray-400 mb-6 flex-grow">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map(tag => (
                        <span key={tag} className="text-xs font-medium text-primary-300 bg-primary-500/10 px-2 py-1 rounded">
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                    <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors">
                        <Github size={16} /> Code
                    </a>
                    <a href={project.live} className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors">
                        <ExternalLink size={16} /> Live Demo
                    </a>
                </div>
            </div>
        </Card>
    </motion.div>
);

const Projects = () => {
    return (
        <section id="projects" className="py-20 px-4 bg-space-900/30">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
                        <span className="text-secondary-400">03.</span> Featured Deployments
                    </h2>
                    <div className="h-1 w-20 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
