import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import Card from '../ui/Card';

const stories = [
  { name: 'Priya Sharma', role: 'SDE at Google', college: 'IIT Delhi', avatar: '👩‍💻', rating: 5, text: 'PlaceAI helped me improve my ATS score from 45 to 92. The mock interviews were incredibly realistic and the AI feedback was spot-on.' },
  { name: 'Rahul Verma', role: 'SDE at Amazon', college: 'NIT Trichy', avatar: '👨‍💻', rating: 5, text: 'The DSA tracker with Striver sheet integration kept me accountable. I solved 150+ problems and cracked Amazon in my first attempt.' },
  { name: 'Ananya Patel', role: 'SWE at Microsoft', college: 'BITS Pilani', avatar: '👩‍🎓', rating: 5, text: 'The AI career coach guided me through my entire placement season. From resume to offer negotiation, it was like having a personal mentor.' },
];

export default function SuccessStoriesSection() {
  return (
    <section id="stories" className="section-padding">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl font-bold">Student <span className="gradient-text">Success Stories</span></h2>
          <p className="text-gray-400 mt-4">Join thousands of students who landed their dream jobs</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stories.map((story, i) => (
            <motion.div key={story.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <Card className="p-6 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{story.avatar}</span>
                  <div>
                    <p className="font-semibold">{story.name}</p>
                    <p className="text-sm text-primary-400">{story.role}</p>
                    <p className="text-xs text-gray-500">{story.college}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-3">
                  {[...Array(story.rating)].map((_, j) => <Star key={j} className="w-4 h-4 text-yellow-500 fill-yellow-500" />)}
                </div>
                <p className="text-sm text-gray-400 italic">"{story.text}"</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
