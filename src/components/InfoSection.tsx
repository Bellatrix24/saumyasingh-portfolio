interface InfoSectionProps {
  onSectionChange: (section: string) => void;
}

const InfoSection = ({ onSectionChange }: InfoSectionProps) => {
  return (
    <div className="fade-in p-6">
      <div className="flex items-center mb-8">
        <button
          onClick={() => onSectionChange('home')}
          className="mr-4 p-2 text-muted-foreground hover:text-foreground transition-colors duration-300"
          aria-label="Back to home"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <h2 className="text-3xl font-light text-foreground stagger-in">About Me</h2>
      </div>

      <div className="space-y-12 max-w-4xl">
        {/* Bio Section with Photo */}
        <section className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Photo */}
          <div className="flex-shrink-0">
            <div className="w-64 h-80 bg-muted rounded-lg flex items-center justify-center text-muted-foreground">
              <img
                src="/sam.png" // Replace with the path to your photo
                alt="Saumya Singh"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Bio Text */}
          <div className="flex-1">
            <div className="prose prose-sm max-w-none">
              <p className="text-base text-foreground leading-relaxed mb-6">
                I'm an Artificial Intelligence and Software Development enthusiast, with a strong focus on creating practical solutions using machine learning and computer vision. My work includes projects in sentiment analysis, handwritten digit recognition, and gesture recognition, where I've achieved significant accuracy improvements by utilizing libraries like TextBlob, TensorFlow/PyTorch, and OpenCV.
              </p>

              <p className="text-base text-foreground leading-relaxed mb-6">
                I also have experience as a Salesforce Developer, where I mastered core modules, Apex development, and Lightning Web Components. I've earned multiple Salesforce Superbadges, showcasing my advanced development skills.
              </p>

              <p className="text-base text-foreground leading-relaxed">
                Beyond my core projects, I'm passionate about building innovative tools that solve real-world problems and enhance user experience. My goal is to continue leveraging my skills to develop intuitive and intelligent systems.
              </p>
            </div>
          </div>
        </section>

        {/* Education */}
        <section>
          <h2 className="text-xl font-light text-foreground mb-6 font-display">
            Education
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-base font-medium text-foreground">
                Bachelor of Technology, Computer Science & Engineering
              </h3>
              <p className="text-sm text-muted-foreground font-mono mb-2">
                SRM Institute of Science & Technology / Chennai, India / 2021-2025
              </p>
            </div>
            <div>
              <h3 className="text-base font-medium text-foreground">
                Higher Secondary education
              </h3>
              <p className="text-sm text-muted-foreground font-mono mb-2">
                The Jain International School / Kanpur, UP / 2018-2020
              </p>
            </div>
            <div>
              <h3 className="text-base font-medium text-foreground">
                Primary & Secondary education
              </h3>
              <p className="text-sm text-muted-foreground font-mono mb-2">
                Delhi Public School Kalyanpur / Kanpur, UP / 2008-2018
              </p>
            </div>
          </div>
        </section>

        {/* Skills & Tools */}
        <section>
          <h2 className="text-xl font-light text-foreground mb-6 font-display">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3 uppercase tracking-wider">
                Programming Languages
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Python, C, C++, Java, JavaScript, SQL, MATLAB</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3 uppercase tracking-wider">
                Libraries & Frameworks
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>PyTorch, TensorFlow, Keras, Numpy, Pandas, Scikit-learn, OpenCV, Matplotlib, SciPy, Seaborn, React, LangChain</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3 uppercase tracking-wider">
                Cloud & DevOps
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>AWS, Google Cloud, Azure, Docker, Kubernetes, Jenkins, Git, Kafka, OpenStack</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3 uppercase tracking-wider">
                Data & Web Technologies
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Hadoop, Spark, Hive, NoSQL, Apache Airflow, Snowflake, PostgreSQL, MongoDB, Cassandra</li>
                <li>HTML, CSS, React.js, Node.js, Express.js, Angular, MySQL</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-light text-foreground mb-6 font-display">
            Experience
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-medium text-foreground">
                Artificial Intelligence Intern
              </h3>
              <p className="text-sm text-muted-foreground font-mono mb-2">
                CodeClause / Bangalore, India / 2024
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Achieved a 92% accuracy improvement in sentiment analysis, handwritten digit recognition, autonomous drone navigation, and gesture recognition projects, utilizing Text Blob, TensorFlow/PyTorch, and OpenCV. Improved customer satisfaction, reduced manual errors, enhanced drone safety, and facilitated intuitive user interfaces.
              </p>
            </div>
            <div>
              <h3 className="text-base font-medium text-foreground">
                Salesforce Developer Intern
              </h3>
              <p className="text-sm text-muted-foreground font-mono mb-2">
                Salesforce / Bangalore, India / 2023
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Completed an intensive 8-week internship mastering core modules including organizational setup, process automation, Apex development, API integration, and Lightning Web Components (LWC). Earned Superbadges in Apex Specialist, Process Automation Specialist, and Developer Super Set, demonstrating advanced Salesforce development skills.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default InfoSection;