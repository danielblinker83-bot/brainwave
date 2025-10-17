import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SUBJECTS } from '../constants/subjects';
import { Card } from '../components/ui/Card';
import { ArrowLeft } from 'lucide-react';

export const SubjectSelect: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark-bg p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft size={20} />
            Terug
          </button>

          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-2">
            Kies je vak
          </h1>
          <p className="text-gray-400 text-lg">
            Welk onderwerp wil je vandaag leren?
          </p>
        </div>

        {/* Subjects grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {SUBJECTS.map((subject, index) => (
            <motion.div
              key={subject.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card
                hover
                onClick={() => navigate(`/quiz/${subject.name}`)}
                className={`
                  subject-card cursor-pointer
                  bg-gradient-to-br from-${subject.color}/20 to-${subject.color}/5
                  border-${subject.color}/30
                  hover:border-${subject.color}
                `}
              >
                <div className="text-center">
                  <div className="text-6xl mb-4">{subject.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {subject.name}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {subject.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
