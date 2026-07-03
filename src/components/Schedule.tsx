import { motion } from 'framer-motion';
import { FaClock } from 'react-icons/fa';

const Schedule = () => {
  const schedule = [
    {
      day: 'Monday',
      classes: [
        { name: 'Yoga', time: '6:00 AM - 7:00 AM', trainer: 'Sophia Lee' },
        { name: 'Strength Training', time: '5:00 PM - 6:30 PM', trainer: 'Alex Carter' },
      ],
    },
    {
      day: 'Tuesday',
      classes: [
        { name: 'CrossFit', time: '7:00 AM - 8:30 AM', trainer: 'Michael Ross' },
        { name: 'Cardio Blast', time: '6:00 PM - 7:00 PM', trainer: 'Alex Carter' },
      ],
    },
    {
      day: 'Wednesday',
      classes: [
        { name: 'Zumba', time: '6:00 AM - 7:00 AM', trainer: 'Sophia Lee' },
        { name: 'HIIT', time: '5:30 PM - 6:30 PM', trainer: 'Michael Ross' },
      ],
    },
    {
      day: 'Thursday',
      classes: [
        { name: 'Functional Fitness', time: '7:00 AM - 8:00 AM', trainer: 'Michael Ross' },
        { name: 'Yoga', time: '6:00 PM - 7:00 PM', trainer: 'Sophia Lee' },
      ],
    },
    {
      day: 'Friday',
      classes: [
        { name: 'Bodybuilding', time: '6:00 AM - 7:30 AM', trainer: 'Alex Carter' },
        { name: 'CrossFit', time: '5:00 PM - 6:30 PM', trainer: 'Michael Ross' },
      ],
    },
    {
      day: 'Saturday',
      classes: [
        { name: 'Full Body Workout', time: '8:00 AM - 10:00 AM', trainer: 'Alex Carter' },
        { name: 'Zumba', time: '4:00 PM - 5:00 PM', trainer: 'Sophia Lee' },
      ],
    },
    {
      day: 'Sunday',
      classes: [
        { name: 'Recovery Session', time: '9:00 AM - 10:00 AM', trainer: 'Sophia Lee' },
        { name: 'Meditation & Stretching', time: '5:00 PM - 6:00 PM', trainer: 'Emma Watson' },
      ],
    },
  ];

  return (
    <section className="py-20 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, #E50914 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-['Montserrat']">
            Weekly Class <span className="text-[#E50914]">Schedule</span>
          </h2>
          <div className="w-24 h-1 bg-[#E50914] mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Plan your week with our diverse range of fitness classes led by expert trainers.
          </p>
        </motion.div>

        {/* Desktop View - Table */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="hidden lg:block overflow-x-auto"
        >
          <div className="glass rounded-3xl p-8">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-4 px-4 text-[#E50914] font-bold font-['Montserrat']">
                    Day
                  </th>
                  <th className="text-left py-4 px-4 text-[#E50914] font-bold font-['Montserrat']">
                    Morning Session
                  </th>
                  <th className="text-left py-4 px-4 text-[#E50914] font-bold font-['Montserrat']">
                    Evening Session
                  </th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((day, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="border-b border-gray-800 hover:bg-white/5 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <span className="font-bold text-white">{day.day}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <div className="font-semibold text-white mb-1">
                          {day.classes[0].name}
                        </div>
                        <div className="text-sm text-gray-400 flex items-center gap-2">
                          <FaClock className="text-[#E50914]" />
                          {day.classes[0].time}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {day.classes[0].trainer}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      {day.classes[1] && (
                        <div>
                          <div className="font-semibold text-white mb-1">
                            {day.classes[1].name}
                          </div>
                          <div className="text-sm text-gray-400 flex items-center gap-2">
                            <FaClock className="text-[#E50914]" />
                            {day.classes[1].time}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {day.classes[1].trainer}
                          </div>
                        </div>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Mobile View - Cards */}
        <div className="lg:hidden space-y-4">
          {schedule.map((day, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="glass p-6 rounded-2xl"
            >
              <h3 className="text-xl font-bold text-[#E50914] mb-4 font-['Montserrat']">
                {day.day}
              </h3>
              <div className="space-y-4">
                {day.classes.map((classItem, idx) => (
                  <div key={idx} className="bg-[#0A0A0A] p-4 rounded-lg">
                    <div className="font-semibold text-white mb-2">
                      {classItem.name}
                    </div>
                    <div className="text-sm text-gray-400 flex items-center gap-2 mb-1">
                      <FaClock className="text-[#E50914]" />
                      {classItem.time}
                    </div>
                    <div className="text-xs text-gray-500">
                      Trainer: {classItem.trainer}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 mb-4">
            Want to reserve a spot in your favorite class?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#E50914] text-white px-8 py-3 rounded-full font-bold hover:bg-[#FF4D4D] transition-colors shadow-lg shadow-[#E50914]/50"
          >
            Book a Class
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Schedule;
