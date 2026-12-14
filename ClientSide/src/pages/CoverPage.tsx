import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Component from "../assets/Component 1.png";
import NavBar from '../components/UniversalComp/NavBar';

const CoverPage = () => {
  const navigate = useNavigate();

  const handleGoToMyTasks = () => {
    navigate('/my-tasks');
  };

  return (
    <div className="relative overflow-hidden min-h-screen bg-gradient-to-br from-[#FCFAFF] via-white to-[#F9F5FF]">
      
      {/* Ultra-light Background Brand Watermark */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="flex items-center gap-8 scale-[0.35] sm:scale-[0.6] lg:scale-90 xl:scale-100"
        >
          {/* Ghosted T mark — light purple tint, no solid box */}
          <div className="w-64 h-64 rounded-[48px] border-[10px] border-[#E9D8FD] flex items-center justify-center">
            <span className="font-[Poppins] font-bold text-[180px] leading-none text-[#E9D8FD]">
              T
            </span>
          </div>
          <span className="font-[Poppins] font-bold text-[140px] leading-none text-[#E9D8FD] tracking-tight">
            TaskDuty
          </span>
        </motion.div>
      </div>

      {/* Barely-there soft glow */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#974FD0]/[0.03] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-[420px] h-[420px] rounded-full bg-[#974FD0]/[0.03] blur-3xl" />

      {/* Main Content */}
      <div className="relative z-10">
        <NavBar />
        <div className="container mx-auto w-11/12">
          <div className="flex flex-col lg:flex-row justify-center items-center gap-10 lg:gap-16 xl:gap-24 pt-10 sm:pt-14 lg:pt-20 pb-16">
            
            {/* Left Text Section */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="flex flex-col justify-center items-center lg:items-start text-center lg:text-left gap-5 w-full max-w-xl"
            >
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.6 }}
                className="font-[Poppins] font-medium text-[#292929] text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.15] tracking-normal"
              >
                Manage your Tasks on{" "}
                <span className="font-[Poppins] font-medium text-[#974FD0]">
                  TaskDuty
                </span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="font-[Poppins] font-bold text-[#090808] text-[15px] sm:text-[16px] leading-relaxed tracking-normal"
              >
                Take control of your workflow with TaskDuty. Easily create, prioritize, and track your daily tasks in one intuitive workspace. Whether managing personal errands or complex projects, TaskDuty gives you the clarity to stay focused, meet your deadlines, and achieve your goals without feeling overwhelmed.
              </motion.p>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.6 }}
                whileHover={{ scale: 1.05, boxShadow: "0px 8px 20px rgba(151, 79, 208, 0.35)" }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={handleGoToMyTasks}
                className="bg-[#974FD0] py-3 px-7 rounded-lg transition-colors hover:bg-[#843eb8] w-full sm:w-auto"
              >
                <p className="font-[Poppins] font-medium text-[#FAF9FB] text-[16px] leading-[100%] tracking-normal">
                  Go to My Tasks
                </p>
              </motion.button>
            </motion.div>

            {/* Right Illustration Section */}
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.7, ease: "easeOut" }}
              className="w-full flex justify-center lg:w-auto"
            >
              <img className="w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[420px] xl:max-w-[480px] h-auto" src={Component} alt="Illustration of people managing a task list" />
            </motion.div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default CoverPage;