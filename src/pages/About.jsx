// src/pages/About.jsx
import { Card } from '../components/ui/Card';

const About = () => (
  <div className="p-10 max-w-2xl mx-auto text-center">
    <Card>
      <h1 className="text-3xl font-bold mb-4 text-blue-600">Mini TaskHub</h1>
      <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
        Энэхүү аппликейшн нь React Context API, React Router болон API integration ашиглан 
        таны өдөр тутмын хийх ажлууд болон тэмдэглэлийг хөтлөх зорилготой.
      </p>
      <div className="mt-6 flex justify-center gap-4 text-sm font-mono">
        <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">v1.0.0</span>
        <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">React + Tailwind</span>
      </div>
    </Card>
  </div>
);

export default About;