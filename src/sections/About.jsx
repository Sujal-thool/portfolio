import { motion } from 'framer-motion';
import Card from '../components/ui/Card';

const About = () => {
    return (
        <section id="about" className="py-20 px-4 relative">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-3xl mx-auto space-y-6"
                >
                    <h2 className="text-3xl md:text-4xl font-bold font-display text-white text-center">
                        <span className="text-primary-400">01.</span> About Me
                    </h2>
                    <Card>
                        <p className="text-gray-300 leading-relaxed mb-4 text-center md:text-left">
                            I am a Cloud & DevOps Engineer passionate about building reliable, scalable, and automated cloud infrastructure. I design and manage systems on AWS, orchestrate containers with Kubernetes, and automate everything with CI/CD pipelines — turning complex deployments into seamless operations.
                        </p>
                        <p className="text-gray-300 leading-relaxed text-center md:text-left">
                            I specialize in bridging the gap between development and operations — crafting Infrastructure as Code with Terraform, monitoring production systems with Prometheus & Grafana, and ensuring zero-downtime deployments. Every pipeline I build is engineered with the precision of a spacecraft's navigation system.
                        </p>
                    </Card>

                </motion.div>
            </div>
        </section>
    );
};

export default About;
