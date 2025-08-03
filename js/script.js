// Toggle navbar on mobile
function toggleMenu() {
  const navLinks = document.getElementById('nav-links');
  navLinks.classList.toggle('show');
}

// Counter animation
const counter = document.getElementById("counter");
let started = false;

function animateCounter() {
  let value = 0;
  const target = 40;
  const speed = 40;
  const interval = setInterval(() => {
    if (value >= target) {
      clearInterval(interval);
      counter.textContent = target;
    } else {
      value++;
      counter.textContent = value;
    }
  }, speed);
}

window.addEventListener("scroll", () => {
  const section = document.querySelector(".study-section");
  const sectionTop = section.getBoundingClientRect().top;
  const screenHeight = window.innerHeight;
  if (!started && sectionTop < screenHeight - 100) {
    animateCounter();
    started = true;
  }
});

// Blog viewer toggle
function showBlog(id) {
  const blogSection = document.getElementById("blog-view");
  const blogImage = document.getElementById("blog-image");
  const blogTitle = document.getElementById("blog-title");
  const blogText = document.getElementById("blog-text");

  const blogData = {
    ug: {
      title: "Undergraduate Programs",
      image: "images/UG.svg",
      text: `<div style="max-width: 1000px; margin: 0 auto; padding: 20px;">
        <p style="font-size: 1.2em; line-height: 1.6; margin-bottom: 30px; text-align: center; color: #34495e;">
          At Lighthouse Arts University, our undergraduate programs are designed to nurture creativity, critical thinking, and technical excellence. Whether you’re drawn to the fine arts, digital design, performance, or communication, we provide a vibrant environment where artistic talent thrives.
        </p>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; margin: 40px 0;">
          <div style="background: #f8f9fa; padding: 25px; border-radius: 10px; border-left: 5px solid #e74c3c;">
            <h3 style="color: #e74c3c; margin-bottom: 15px; font-size: 1.4em;">🎨 Bachelor of Fine Arts (BFA)</h3>
            <ul style="list-style: none; padding: 0;">
              <li style="margin: 8px 0; padding-left: 20px;">• Visual Arts - Painting, Drawing, Printmaking</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Sculpture - Traditional and Contemporary Media</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Photography - Digital and Analog Techniques</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Ceramics - Functional and Sculptural</li>
            </ul>
          </div>

          <div style="background: #f8f9fa; padding: 25px; border-radius: 10px; border-left: 5px solid #9b59b6;">
            <h3 style="color: #9b59b6; margin-bottom: 15px; font-size: 1.4em;">🎭 Bachelor of Performing Arts (BPA)</h3>
            <ul style="list-style: none; padding: 0;">
              <li style="margin: 8px 0; padding-left: 20px;">• Music - Performance, Composition, Music Technology</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Dance - Contemporary, Classical, Choreography</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Theatre - Acting, Directing, Stage Design</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Musical Theatre - Triple Threat Training</li>
            </ul>
          </div>

          <div style="background: #f8f9fa; padding: 25px; border-radius: 10px; border-left: 5px solid #3498db;">
            <h3 style="color: #3498db; margin-bottom: 15px; font-size: 1.4em;">🎨 Bachelor of Design (B.Des)</h3>
            <ul style="list-style: none; padding: 0;">
              <li style="margin: 8px 0; padding-left: 20px;">• Interior Design - Residential and Commercial</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Fashion Design - Apparel and Accessories</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Graphic Design - Branding and Digital Media</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Communication Design - UX/UI and Interactive</li>
            </ul>
          </div>

          <div style="background: #f8f9fa; padding: 25px; border-radius: 10px; border-left: 5px solid #27ae60;">
            <h3 style="color: #27ae60; margin-bottom: 15px; font-size: 1.4em;">📚 Bachelor of Arts (BA)</h3>
            <ul style="list-style: none; padding: 0;">
              <li style="margin: 8px 0; padding-left: 20px;">• Art History - Global Perspectives</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Cultural Studies - Contemporary Issues</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Media Arts - Film and Digital Production</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Arts Administration - Gallery and Museum Management</li>
            </ul>
          </div>
        </div>

        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 15px; text-align: center; margin: 40px 0;">
          <h3 style="margin-bottom: 20px; font-size: 1.5em;">Why Choose Our Undergraduate Programs?</h3>
          <p style="font-size: 1.1em; line-height: 1.6; margin: 0;">
            Our programs feature small class sizes, state-of-the-art facilities, and mentorship from practicing artists and industry professionals. Students graduate with both technical mastery and conceptual depth, ready to make their mark in the creative world.
          </p>
        </div>
      </div>`
    },
    graduate: {
      title: "Graduate Programs",
      image: "images/graduate.svg",
      text: `<div style="max-width: 1000px; margin: 0 auto; padding: 20px;">
        <p style="font-size: 1.2em; line-height: 1.6; margin-bottom: 30px; text-align: center; color: #34495e;">
          Take your artistic practice to the next level with our comprehensive graduate programs. Our Master's and Doctoral degrees combine rigorous academic study with intensive studio practice, preparing you for leadership roles in the arts.
        </p>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 25px; margin: 40px 0;">
          <div style="background: linear-gradient(135deg, #4a90e2, #7b68ee); color: white; padding: 25px; border-radius: 15px;">
            <h3 style="margin-bottom: 15px; font-size: 1.4em;">🎓 Master of Fine Arts (MFA)</h3>
            <p style="margin-bottom: 10px; opacity: 0.9;">2 Years • Terminal Degree</p>
            <ul style="list-style: none; padding: 0;">
              <li style="margin: 8px 0; padding-left: 20px;">• Studio Art - Painting, Sculpture, Mixed Media</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Digital Arts - New Media and Interactive Design</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Photography - Contemporary Practice and Theory</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Printmaking - Traditional and Experimental</li>
            </ul>
          </div>

          <div style="background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 25px; border-radius: 15px;">
            <h3 style="margin-bottom: 15px; font-size: 1.4em;">🎓 Master of Arts (MA)</h3>
            <p style="margin-bottom: 10px; opacity: 0.9;">1.5 Years • Research Focus</p>
            <ul style="list-style: none; padding: 0;">
              <li style="margin: 8px 0; padding-left: 20px;">• Art History and Criticism</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Museum and Gallery Studies</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Arts Education and Community Engagement</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Cultural Policy and Arts Administration</li>
            </ul>
          </div>

          <div style="background: linear-gradient(135deg, #f093fb, #f5576c); color: white; padding: 25px; border-radius: 15px;">
            <h3 style="margin-bottom: 15px; font-size: 1.4em;">🎓 Master of Design (M.Des)</h3>
            <p style="margin-bottom: 10px; opacity: 0.9;">2 Years • Innovation Focus</p>
            <ul style="list-style: none; padding: 0;">
              <li style="margin: 8px 0; padding-left: 20px;">• Advanced Graphic Design</li>
              <li style="margin: 8px 0; padding-left: 20px;">• User Experience Design</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Sustainable Design Practices</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Design Research and Innovation</li>
            </ul>
          </div>

          <div style="background: linear-gradient(135deg, #2c3e50, #4a90e2); color: white; padding: 25px; border-radius: 15px;">
            <h3 style="margin-bottom: 15px; font-size: 1.4em;">🎓 Doctor of Philosophy (Ph.D.)</h3>
            <p style="margin-bottom: 10px; opacity: 0.9;">4-5 Years • Research Doctorate</p>
            <ul style="list-style: none; padding: 0;">
              <li style="margin: 8px 0; padding-left: 20px;">• Art History and Theory</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Visual Culture Studies</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Creative Practice Research</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Arts Education Leadership</li>
            </ul>
          </div>
        </div>

        <div style="background: #f8f9fa; padding: 30px; border-radius: 15px; text-align: center; margin: 40px 0; border: 2px solid #e9ecef;">
          <h3 style="color: #2c3e50; margin-bottom: 20px; font-size: 1.5em;">Graduate Student Benefits</h3>
          <p style="font-size: 1.1em; line-height: 1.6; margin: 0; color: #34495e;">
            Graduate students enjoy dedicated studio spaces, research funding opportunities, teaching assistantships, and access to our extensive visiting artist program. Our alumni go on to successful careers as practicing artists, curators, educators, and cultural leaders.
          </p>
        </div>
      </div>`
    },
    online: {
      title: "Online Programs",
      image: "images/online.svg",
      text: `<div style="max-width: 1000px; margin: 0 auto; padding: 20px;">
        <p style="font-size: 1.2em; line-height: 1.6; margin-bottom: 30px; text-align: center; color: #34495e;">
          Experience the flexibility of online learning without compromising on quality. Our accredited online programs bring Lighthouse Arts University's renowned education directly to you, wherever you are.
        </p>

        <div style="background: linear-gradient(135deg, #00c851, #1e90ff); color: white; padding: 30px; border-radius: 15px; margin: 30px 0;">
          <h3 style="margin-bottom: 20px; font-size: 1.5em; text-align: center;">💻 Online Degree Programs</h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px;">
            <div style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 8px;">• Bachelor of Arts in Digital Media Arts</div>
            <div style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 8px;">• Bachelor of Arts in Art History</div>
            <div style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 8px;">• Master of Arts in Arts Administration</div>
            <div style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 8px;">• Certificate in Digital Design</div>
            <div style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 8px;">• Certificate in Art Therapy Foundations</div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; margin: 40px 0;">
          <div style="background: #f8f9fa; padding: 25px; border-radius: 10px; border-left: 5px solid #f1c40f;">
            <h3 style="color: #f39c12; margin-bottom: 15px; font-size: 1.3em;">🌟 Program Features</h3>
            <ul style="list-style: none; padding: 0;">
              <li style="margin: 8px 0; padding-left: 20px;">• Live virtual studio sessions with faculty</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Interactive online galleries and critiques</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Digital portfolio development</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Access to extensive online art databases</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Virtual reality art experiences</li>
              <li style="margin: 8px 0; padding-left: 20px;">• One-on-one mentoring sessions</li>
            </ul>
          </div>

          <div style="background: #f8f9fa; padding: 25px; border-radius: 10px; border-left: 5px solid #3498db;">
            <h3 style="color: #2980b9; margin-bottom: 15px; font-size: 1.3em;">📱 Learning Platform</h3>
            <ul style="list-style: none; padding: 0;">
              <li style="margin: 8px 0; padding-left: 20px;">• Mobile-friendly course access</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Collaborative digital workspaces</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Real-time feedback and assessment</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Integration with professional software</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Virtual campus tours and events</li>
            </ul>
          </div>

          <div style="background: #f8f9fa; padding: 25px; border-radius: 10px; border-left: 5px solid #27ae60;">
            <h3 style="color: #27ae60; margin-bottom: 15px; font-size: 1.3em;">🎯 Student Support</h3>
            <ul style="list-style: none; padding: 0;">
              <li style="margin: 8px 0; padding-left: 20px;">• Dedicated online student advisors</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Technical support 24/7</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Career services and job placement</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Alumni networking opportunities</li>
              <li style="margin: 8px 0; padding-left: 20px;">• Financial aid and scholarship assistance</li>
            </ul>
          </div>
        </div>

        <div style="background: linear-gradient(135deg, #007e33, #00c851); color: white; padding: 30px; border-radius: 15px; text-align: center; margin: 40px 0;">
          <h3 style="margin-bottom: 20px; font-size: 1.5em;">🌍 Global Learning Community</h3>
          <p style="font-size: 1.1em; line-height: 1.6; margin: 0;">
            Our online programs maintain the same rigorous standards as our on-campus offerings, with flexible scheduling options for working professionals and international students. Join a global community of creative learners and advance your artistic career from anywhere in the world.
          </p>
        </div>
      </div>`
    },
    apply: {
      title: "Apply for Free",
      image: "images/apply.svg",
      text: `Ready to join the Lighthouse Arts University community? We've made the application process simple, accessible, and completely free. Start your creative journey today!

🆓 Free Application Process:
• No application fee required
• Online application takes 15-20 minutes
• Rolling admissions for most programs
• Early decision and regular decision options
• Transfer student applications welcome

📋 Application Requirements:
• Completed online application form
• Official high school or college transcripts
• Portfolio submission (program-specific)
• Personal statement (500-750 words)
• Two letters of recommendation
• Optional: SAT/ACT scores (test-optional)

🎨 Portfolio Guidelines:
• Undergraduate: 15-20 pieces of recent work
• Graduate: 20-25 pieces plus artist statement
• Digital submissions preferred
• Multiple media types encouraged
• Process work and sketchbooks welcome

💰 Financial Aid Available:
• Merit-based scholarships up to full tuition
• Need-based grants and work-study
• State and federal aid programs
• Payment plans available
• International student scholarships

📅 Important Dates:
• Early Decision: November 15
• Regular Decision: February 1
• Transfer Applications: Rolling basis
• Graduate Programs: January 15
• International Students: December 1

Questions? Our admissions counselors are here to help every step of the way. Schedule a virtual meeting or campus visit to learn more about your future at Lighthouse Arts University.`
    },
    requirements: {
      title: "Admission Requirements",
      image: "images/requirements.svg",
      text: `At Lighthouse Arts University, we seek students who demonstrate creative potential, academic readiness, and a passion for the arts. Our holistic review process considers your unique talents and experiences.

📚 Academic Requirements:

Undergraduate Programs:
• High school diploma or equivalent
• Minimum 2.5 GPA (3.0 preferred)
• Four years of English
• Three years of mathematics
• Two years of science
• Two years of social studies
• Two years of foreign language (recommended)

Graduate Programs:
• Bachelor's degree from accredited institution
• Minimum 3.0 undergraduate GPA
• Relevant coursework or experience in chosen field
• Professional experience (preferred for some programs)

🎨 Portfolio Requirements:

Undergraduate Portfolio:
• 15-20 pieces of original artwork
• Variety of media and techniques
• Include observational drawing samples
• Process work and sketchbooks encouraged
• Digital format preferred (PDF or online gallery)

Graduate Portfolio:
• 20-25 pieces of cohesive body of work
• Artist statement (1000-1500 words)
• Demonstration of technical proficiency
• Evidence of conceptual development
• Professional presentation quality

📝 Additional Materials:
• Personal statement explaining your artistic goals
• Two letters of recommendation (one academic, one professional)
• Resume or CV highlighting relevant experience
• Official transcripts from all institutions attended

🌍 International Students:
• TOEFL (minimum 80) or IELTS (minimum 6.5)
• Credential evaluation for foreign transcripts
• Financial documentation (I-20 processing)
• Passport and visa requirements

💡 Special Considerations:
• Portfolio reviews available by appointment
• Transfer credit evaluation
• Military veterans support services
• Accessibility accommodations available
• Non-traditional student pathways

We encourage all prospective students to schedule a portfolio review with our faculty to receive personalized feedback and guidance on your application.`
    },
    life: {
      title: "Life at College",
      image: "images/life.svg",
      text: `Life at Lighthouse Arts University is a vibrant tapestry of creativity, collaboration, and personal growth. Our campus buzzes with artistic energy 24/7, offering endless opportunities to explore, create, and connect.

🏠 Campus Living:
• Modern residence halls with art-focused living communities
• Studio spaces available 24/7 for resident students
• Themed floors: Digital Arts, Fine Arts, Performing Arts
• Sustainable living options and eco-friendly initiatives
• Quiet study spaces and collaborative work areas

🍽️ Dining & Wellness:
• Farm-to-table dining with local artist-designed spaces
• Vegetarian, vegan, and international cuisine options
• Campus wellness center with fitness facilities
• Mental health and counseling services
• Meditation and mindfulness programs

🎭 Cultural Life:
• Weekly gallery openings and artist talks
• Student-run coffee house with live performances
• Film screenings and documentary festivals
• Poetry readings and literary events
• Fashion shows and design exhibitions

🌟 Campus Traditions:
• Annual Spring Arts Festival
• Midnight Gallery Crawl during finals week
• Collaborative mural projects each semester
• Senior thesis exhibition celebrations
• Alumni homecoming art market

🌍 Community Engagement:
• Partnerships with local museums and galleries
• Community art workshops and outreach programs
• Public art installations throughout the city
• Volunteer opportunities with arts nonprofits
• Study abroad programs in artistic capitals

🎨 Creative Spaces:
• 24/7 access to studios and labs
• Maker spaces with 3D printing and laser cutting
• Photography darkrooms and digital labs
• Music practice rooms and recording studios
• Dance studios and performance spaces

At Lighthouse, you're not just a student – you're part of a creative community that will inspire and challenge you every day.`
    },
    students: {
      title: "Our Students",
      image: "images/students.svg",
      text: `Our students are the heart and soul of Lighthouse Arts University. Coming from diverse backgrounds and bringing unique perspectives, they create a dynamic community of emerging artists, designers, and creative thinkers.

👥 Student Demographics:
• 2,800 undergraduate students
• 450 graduate students
• Students from all 50 states and 35 countries
• 65% identify as artists of color
• 40% are first-generation college students
• Average class size: 15 students

🏆 Student Achievements:
• 95% of graduates employed or in graduate school within 6 months
• Student work featured in major galleries and museums
• Recipients of prestigious fellowships and grants
• Award winners at national and international competitions
• Entrepreneurs launching successful creative businesses

🎨 Student Spotlights:

Maya Chen '24 - Digital Arts
"My interactive installation was featured at the Venice Biennale. The interdisciplinary approach at Lighthouse taught me to think beyond traditional boundaries."

Marcus Rodriguez '23 - Theatre
"From student productions to Broadway auditions, Lighthouse gave me the confidence and skills to pursue my dreams professionally."

Aisha Patel '25 - Fashion Design
"The sustainable fashion program here opened my eyes to ethical design. I'm launching my own eco-friendly clothing line next year."

🌟 Student Organizations:
• Student Government Association
• Diversity and Inclusion Council
• International Student Association
• LGBTQ+ Arts Alliance
• Veterans in the Arts
• First-Generation Student Network

💼 Career Success:
• Alumni working at major studios, galleries, and design firms
• Graduates teaching at prestigious institutions
• Successful freelance artists and entrepreneurs
• Leaders in arts administration and cultural institutions
• Award-winning filmmakers, musicians, and writers

🤝 Peer Support:
• Peer mentoring programs
• Study groups and critique circles
• Collaborative project opportunities
• Cross-disciplinary team projects
• Senior-to-freshman guidance programs

Our students don't just create art – they create change, community, and lasting impact in the world.`
    },
    activities: {
      title: "Activities & Organisations",
      image: "images/activities.svg",
      text: `With over 30 student organizations and countless activities, there's something for every interest at Lighthouse Arts University. Get involved, make friends, and enhance your college experience!

🎨 Academic & Professional Organizations:

Art & Design:
• Student Art Association
• Graphic Design Society
• Photography Club
• Ceramics Guild
• Printmaking Collective
• Digital Arts Innovation Lab

Performing Arts:
• Theatre Troupe
• Dance Ensemble
• Music Collective
• Improv Comedy Group
• Musical Theatre Society
• Spoken Word Poetry Club

🏃‍♀️ Sports & Recreation:
• Intramural Sports League
• Rock Climbing Club
• Yoga and Wellness Group
• Outdoor Adventure Club
• Cycling Team
• Ultimate Frisbee
• Basketball and Volleyball Teams

🌍 Cultural & Social Organizations:
• International Student Association
• Black Student Union
• Latinx Arts Collective
• Asian Pacific Islander Alliance
• LGBTQ+ Pride Alliance
• Indigenous Arts Circle
• Interfaith Council

📚 Academic Support:
• Peer Tutoring Network
• Study Abroad Club
• Academic Honor Society
• Research Symposium Committee
• Graduate School Prep Group

🎪 Special Interest Groups:
• Sustainability and Green Arts
• Gaming and Digital Culture
• Fashion and Style Collective
• Food and Culinary Arts
• Technology and Innovation
• Community Service Corps

🏆 Annual Events & Competitions:
• Spring Arts Festival (3-day celebration)
• Student Film Festival
• Fashion Show Extravaganza
• Battle of the Bands
• Poetry Slam Championships
• Art Auction Fundraiser
• Homecoming Art Market
• Senior Thesis Exhibitions

💡 Leadership Opportunities:
• Student Government positions
• Organization officer roles
• Event planning committees
• Campus tour guide program
• Resident advisor positions
• Peer mentor programs

🎯 Benefits of Involvement:
• Develop leadership skills
• Build professional networks
• Gain event planning experience
• Enhance your resume
• Create lasting friendships
• Contribute to campus culture

Join us and discover your passion beyond the classroom!`
    },
    alumni: {
      title: "Our Alumni",
      image: "images/alumni.svg",
      text: `Our alumni are making waves across the creative industries, from Hollywood studios to prestigious galleries, from innovative startups to cultural institutions worldwide. Their success is a testament to the transformative power of arts education.

🌟 Notable Alumni:

Film & Media:
• Sarah Kim '15 - Emmy-winning documentary filmmaker
• David Martinez '12 - Visual effects supervisor for Marvel Studios
• Lisa Chen '18 - Netflix series creator and showrunner
• Ahmed Hassan '14 - Award-winning cinematographer

Fine Arts:
• Maria Gonzalez '10 - Works in MoMA permanent collection
• James Thompson '13 - Guggenheim Fellowship recipient
• Priya Sharma '16 - Venice Biennale featured artist
• Robert Johnson '11 - MacArthur "Genius" Grant winner

Design & Technology:
• Jennifer Wu '17 - Lead designer at Apple
• Carlos Rivera '14 - Founder of sustainable fashion brand
• Anna Petrov '19 - UX director at major tech company
• Michael Brown '13 - Creative director at global ad agency

Performing Arts:
• Isabella Rodriguez '16 - Broadway leading actress
• Kevin Park '15 - Principal dancer with American Ballet Theatre
• Samantha Davis '18 - Grammy-nominated recording artist
• Tony Williams '12 - Tony Award-winning director

🏢 Career Paths:
• 45% working as professional artists and creatives
• 25% in arts education and academia
• 15% in arts administration and cultural institutions
• 10% as entrepreneurs and business owners
• 5% in arts therapy and community programs

🌍 Global Impact:
• Alumni working in 40+ countries
• Founders of 200+ creative businesses
• Teachers inspiring the next generation
• Cultural leaders shaping communities
• Advocates for arts accessibility and inclusion

📈 Career Statistics:
• 95% employment rate within 6 months of graduation
• Average starting salary: $45,000
• 78% report high job satisfaction
• 65% receive promotions within 2 years
• 40% pursue advanced degrees

🤝 Alumni Network Benefits:
• Mentorship programs connecting students with professionals
• Job placement assistance and career counseling
• Networking events in major cities
• Professional development workshops
• Portfolio reviews and career guidance
• Industry connections and referrals

🎯 Alumni Services:
• Lifetime career support
• Alumni directory and networking platform
• Continuing education opportunities
• Gallery space for alumni exhibitions
• Annual alumni awards ceremony
• Regional alumni chapters worldwide

Join our network of successful creatives who are changing the world through art, one project at a time.`
    },
    giving: {
      title: "Giving Back",
      image: "images/giving.svg",
      text: `Your support helps ensure that talented students can pursue their artistic dreams regardless of their financial circumstances. Every gift, no matter the size, makes a meaningful difference in a student's life.

💝 Ways to Give:

Scholarships & Financial Aid:
• Merit-based scholarships for exceptional talent
• Need-based grants for underserved students
• Emergency financial assistance fund
• Study abroad scholarship opportunities
• Graduate student research funding

🏢 Facility & Equipment Support:
• State-of-the-art studio equipment
• Technology upgrades and software licenses
• Library and research resources
• Performance and exhibition spaces
• Accessibility improvements

👨‍🏫 Faculty & Programs:
• Endowed faculty positions
• Visiting artist program funding
• Professional development for educators
• New program development
• Research and innovation initiatives

🎨 Student Experience:
• Student organization funding
• Campus events and programming
• Career services and job placement
• Mental health and wellness programs
• Diversity and inclusion initiatives

💰 Giving Levels & Recognition:

Patron Circle ($1,000+):
• Annual donor recognition event
• Behind-the-scenes campus tours
• Priority seating at performances
• Quarterly impact reports

Benefactor Society ($5,000+):
• Named scholarship opportunities
• Private studio visits with faculty
• Exclusive alumni networking events
• Personalized thank-you artwork

Visionary Guild ($10,000+):
• Naming opportunities for spaces
• Advisory board participation
• VIP access to all campus events
• Annual appreciation dinner

Legacy Society ($25,000+):
• Permanent recognition displays
• Endowment fund establishment
• Strategic planning involvement
• Lifetime achievement awards

🌟 Impact Stories:

"Thanks to scholarship support, I could focus on my art instead of working multiple jobs. Now I'm a successful gallery owner giving back to the next generation." - Maria S., Class of '15

"The equipment donation allowed our students to work with industry-standard tools, preparing them for professional careers." - Professor Johnson, Digital Arts

🎯 Current Priorities:
• $2M campaign for new maker space
• $500K for student emergency fund
• $1M for faculty research grants
• $750K for accessibility improvements
• $300K for mental health services

📊 Transparency & Accountability:
• Annual financial reports
• Impact measurement and reporting
• Donor stewardship and communication
• Ethical fundraising practices
• Board oversight and governance

🤝 Other Ways to Support:
• Volunteer as a mentor or guest speaker
• Offer internships and job opportunities
• Donate artwork or equipment
• Host alumni networking events
• Advocate for arts education funding

Together, we can ensure that Lighthouse Arts University remains a beacon of creativity and opportunity for generations to come.`
    },
    why: {
      title: "Why Lighthouse Arts University?",
      image: "images/why.svg",
      text: `Choosing the right university is one of the most important decisions you'll make. Here's why thousands of students choose Lighthouse Arts University to launch their creative careers.

🎨 Academic Excellence:
• Nationally ranked arts programs
• Faculty who are practicing professionals
• Small class sizes (average 15 students)
• Interdisciplinary learning opportunities
• State-of-the-art facilities and equipment
• Accredited by top arts education organizations

🌟 Unique Advantages:

Creative Community:
• Collaborative, not competitive environment
• Diverse student body from around the world
• Peer mentorship and support networks
• Cross-disciplinary project opportunities
• Visiting artist program with industry leaders

Real-World Experience:
• Internships with major studios and galleries
• Professional portfolio development
• Industry networking opportunities
• Exhibition and performance opportunities
• Entrepreneurship and business training

🏆 Proven Success:
• 95% job placement rate within 6 months
• Alumni working at top companies worldwide
• Award-winning student and faculty work
• Strong industry partnerships
• Extensive alumni network support

💡 Innovation & Technology:
• Cutting-edge digital labs and studios
• Virtual reality and augmented reality programs
• 3D printing and fabrication facilities
• Industry-standard software and equipment
• Research opportunities in emerging media

🌍 Global Perspective:
• Study abroad programs in 15 countries
• International exchange partnerships
• Multicultural campus community
• Global arts and culture curriculum
• Language learning opportunities

🤝 Support Services:
• Academic advising and career counseling
• Mental health and wellness programs
• Financial aid and scholarship assistance
• Accessibility services and accommodations
• First-generation student support

🎯 Location Benefits:
• Vibrant arts district location
• Walking distance to galleries and museums
• Public transportation access
• Internship opportunities nearby
• Cultural events and festivals year-round

💰 Value & Affordability:
• Competitive tuition rates
• Generous financial aid packages
• Merit and need-based scholarships
• Work-study opportunities
• Payment plan options

"Lighthouse didn't just teach me techniques – it taught me how to think like an artist and succeed as a professional." - Alumni testimonial

Choose Lighthouse Arts University and join a community that will inspire, challenge, and support you throughout your creative journey.`
    },
    service: {
      title: "Our Services",
      image: "images/service.svg",
      text: `At Lighthouse Arts University, we're committed to supporting every aspect of your academic and personal journey. Our comprehensive services ensure you have everything you need to succeed.

🎓 Academic Support Services:

Academic Advising:
• Personalized degree planning
• Course selection guidance
• Academic progress monitoring
• Transfer credit evaluation
• Graduate school preparation

Learning Resources:
• Tutoring and study groups
• Writing center assistance
• Research support and library services
• Technology training and support
• Accessibility accommodations

🏥 Health & Wellness:

Physical Health:
• On-campus health center
• Preventive care and treatment
• Health insurance assistance
• Fitness center and recreation programs
• Nutrition counseling

Mental Health:
• Counseling and psychological services
• Crisis intervention and support
• Stress management workshops
• Peer support groups
• Mindfulness and meditation programs

💼 Career Services:

Professional Development:
• Resume and portfolio reviews
• Interview preparation and practice
• Job search strategies and networking
• Internship placement assistance
• Career fairs and employer connections

Industry Connections:
• Alumni mentorship programs
• Professional guest speakers
• Industry partnership opportunities
• Freelance and entrepreneurship guidance
• Graduate school application support

🏠 Student Life Services:

Housing & Dining:
• Residence hall accommodations
• Meal plan options and dietary needs
• Housing application and roommate matching
• Residential programming and activities
• Off-campus housing assistance

Campus Safety:
• 24/7 security and emergency response
• Safety escort services
• Emergency notification systems
• Safety education and awareness programs
• Incident reporting and support

💰 Financial Services:

Financial Aid:
• FAFSA completion assistance
• Scholarship application guidance
• Work-study job placement
• Emergency financial assistance
• Financial literacy education

Student Accounts:
• Tuition payment plans
• Billing and account management
• Refund processing
• Financial holds resolution
• Budget planning assistance

🌍 Diversity & Inclusion:

Support Programs:
• First-generation student services
• International student support
• LGBTQ+ resource center
• Multicultural student programs
• Veterans services and benefits

Accessibility:
• Disability services and accommodations
• Assistive technology support
• Note-taking and testing accommodations
• Physical accessibility improvements
• Sign language interpretation

📚 Technology Services:

IT Support:
• Computer labs and equipment access
• Software licensing and training
• Network and internet connectivity
• Technical troubleshooting
• Digital portfolio platforms

Innovation Labs:
• 3D printing and fabrication
• Virtual reality equipment
• Digital media production
• Maker space access
• Equipment checkout programs

🎯 Specialized Services:

Arts-Specific Support:
• Portfolio development guidance
• Exhibition and performance opportunities
• Professional critique sessions
• Artist statement writing assistance
• Grant writing and funding support

Community Engagement:
• Volunteer opportunity coordination
• Community service programs
• Local arts organization partnerships
• Public art project participation
• Cultural event planning

Our dedicated staff is here to help you navigate your university experience and achieve your goals. Don't hesitate to reach out – we're here for you every step of the way.`
    },
    // Additional Admissions Pages
    "admissions-ug": {
      title: "Undergraduate Admissions",
      image: "images/apply.svg",
      text: `Ready to start your undergraduate journey at Lighthouse Arts University? Our comprehensive admissions process is designed to identify creative potential and academic readiness.

🎓 Undergraduate Admission Process:

Application Requirements:
• Completed online application (free)
• Official high school transcripts
• Minimum 2.5 GPA (3.0 preferred)
• Creative portfolio (15-20 pieces)
• Personal statement (500-750 words)
• Two letters of recommendation
• Optional: SAT/ACT scores (test-optional)

📅 Important Deadlines:
• Early Decision: November 15 (binding)
• Early Action: December 1 (non-binding)
• Regular Decision: February 1
• Rolling Admissions: March 1 - July 1

🎨 Portfolio Requirements:
• 15-20 pieces of original artwork
• Variety of media encouraged
• Include observational drawings
• Process work and sketchbooks welcome
• Digital submission preferred

💰 Financial Aid for Undergraduates:
• Merit scholarships up to $20,000/year
• Need-based grants and work-study
• State and federal aid programs
• First-generation student scholarships
• Talent-based awards

🏆 What We Look For:
• Creative potential and artistic vision
• Academic preparation and motivation
• Commitment to artistic growth
• Diversity of experiences and perspectives
• Leadership and community involvement

📊 Admission Statistics:
• Acceptance rate: 65%
• Average GPA: 3.4
• Students from all 50 states
• 40% first-generation college students
• 60% receive financial aid

Ready to apply? Start your free application today and join our community of emerging artists!`
    },
    "admissions-graduate": {
      title: "Graduate Admissions",
      image: "images/graduate.svg",
      text: `Take your artistic practice to the next level with our rigorous graduate programs. We seek candidates who demonstrate exceptional creative potential and scholarly commitment.

🎓 Graduate Admission Requirements:

Master's Programs (MFA, MA, M.Des):
• Bachelor's degree from accredited institution
• Minimum 3.0 undergraduate GPA
• 20-25 piece portfolio
• Artist statement (1000-1500 words)
• Three letters of recommendation
• Official transcripts from all institutions
• GRE scores (program-specific requirements)

Doctoral Programs (Ph.D.):
• Master's degree preferred
• Minimum 3.5 GPA in graduate work
• Comprehensive portfolio or research samples
• Research proposal (2000-3000 words)
• Three academic references
• Writing sample (scholarly work)
• Interview required

📅 Application Deadlines:
• Fall Admission: January 15
• Spring Admission: October 1 (limited programs)
• International Students: December 1

🎨 Portfolio Guidelines:
• Cohesive body of work demonstrating artistic maturity
• Evidence of technical proficiency
• Conceptual development and innovation
• Professional presentation quality
• Include process documentation

💰 Graduate Funding:
• Teaching assistantships with tuition remission
• Research assistantships
• Graduate fellowships up to $25,000
• Conference and travel funding
• Professional development grants

🔬 Research Opportunities:
• Faculty-mentored research projects
• Access to specialized equipment and facilities
• Collaboration with museums and galleries
• Publication and exhibition opportunities
• Interdisciplinary research initiatives

📊 Program Statistics:
• Acceptance rate: 35%
• Average cohort size: 8-12 students
• 95% receive funding support
• 90% complete degree within program timeline
• Strong job placement in academia and industry

Ready to advance your artistic career? Apply to our graduate programs and join a community of scholar-artists.`
    },
    "admissions-online": {
      title: "Online Program Admissions",
      image: "images/online.svg",
      text: `Join our innovative online learning community from anywhere in the world. Our online programs maintain the same rigorous standards as our on-campus offerings.

💻 Online Program Admission:

Available Programs:
• Bachelor of Arts in Digital Media Arts
• Bachelor of Arts in Art History
• Master of Arts in Arts Administration
• Certificate in Digital Design
• Certificate in Art Therapy Foundations

📋 Admission Requirements:

Undergraduate Online:
• High school diploma or equivalent
• Minimum 2.5 GPA
• Digital portfolio (10-15 pieces)
• Personal statement (500 words)
• One letter of recommendation
• Technology requirements assessment

Graduate Online:
• Bachelor's degree from accredited institution
• Minimum 3.0 GPA
• Professional portfolio or writing samples
• Statement of purpose (750 words)
• Two letters of recommendation
• Professional experience preferred

🌍 International Students Welcome:
• English proficiency required (TOEFL/IELTS)
• Credential evaluation for foreign transcripts
• Flexible scheduling for different time zones
• Cultural exchange opportunities
• Global alumni network

💻 Technology Requirements:
• Reliable high-speed internet connection
• Computer with updated software
• Digital camera or smartphone
• Access to creative software (provided)
• Quiet study space for virtual classes

📅 Rolling Admissions:
• Applications accepted year-round
• Multiple start dates per year
• Accelerated and part-time options
• Transfer credit evaluation
• Prior learning assessment

🎯 Online Learning Features:
• Live virtual studio sessions
• Interactive online galleries
• Real-time feedback and critiques
• Digital portfolio development
• Virtual reality art experiences
• 24/7 access to course materials

💰 Online Program Benefits:
• Reduced tuition rates
• No campus housing costs
• Flexible payment plans
• Same financial aid eligibility
• Professional development focus

📊 Online Student Success:
• 92% completion rate
• High student satisfaction scores
• Strong career advancement outcomes
• Active online community
• Comprehensive support services

Ready to learn from anywhere? Apply to our online programs and experience world-class arts education on your schedule.`
    },
    // Additional Student Life Pages
    "life-ug": {
      title: "Undergraduate Student Life",
      image: "images/life.svg",
      text: `Undergraduate life at Lighthouse Arts University is an exciting journey of creative discovery, personal growth, and lifelong friendships.

🏠 Undergraduate Housing:

Residence Halls:
• First-year students live in themed communities
• Art-focused living-learning communities
• 24/7 studio access for residents
• Resident advisors who are upperclass art students
• Programming focused on creative development

Housing Options:
• Traditional residence halls with art studios
• Apartment-style living for upperclassmen
• Themed floors: Digital Arts, Fine Arts, Performing Arts
• Quiet study floors and collaborative spaces
• Sustainable living options

🎨 Academic Experience:

First-Year Experience:
• Foundation courses in multiple art disciplines
• Small seminar classes (15 students max)
• Faculty mentorship program
• Peer tutoring and study groups
• Academic success workshops

Studio Culture:
• 24/7 access to studios and labs
• Collaborative project opportunities
• Critique sessions and peer feedback
• Visiting artist workshops
• Student exhibition opportunities

🌟 Social Life:

Campus Events:
• Welcome Week activities and ice breakers
• Monthly themed parties and mixers
• Art supply swaps and studio tours
• Movie nights and game tournaments
• Seasonal festivals and celebrations

Traditions:
• Freshman paint fight during orientation
• Annual talent show and open mic nights
• Secret Santa art exchanges
• Senior thesis celebration parties
• Graduation portfolio exhibitions

🏃‍♀️ Activities & Organizations:

Student Government:
• Undergraduate Student Association
• Class representatives and committees
• Event planning and budget allocation
• Campus improvement initiatives
• Academic policy input

Clubs & Organizations:
• 20+ undergraduate-focused clubs
• Intramural sports and fitness groups
• Cultural and identity-based organizations
• Academic honor societies
• Community service groups

💼 Career Preparation:

Professional Development:
• Portfolio development workshops
• Internship placement assistance
• Career fairs and networking events
• Alumni mentorship programs
• Graduate school preparation

Real-World Experience:
• Local gallery and museum partnerships
• Community art project participation
• Freelance and commission opportunities
• Study abroad programs
• Professional conference attendance

🎯 Support Services:

Academic Support:
• Academic advisors for each major
• Tutoring and study skills workshops
• Time management and organization help
• Stress management during finals
• Academic probation support

Personal Support:
• Counseling and mental health services
• Peer support groups and mentoring
• Financial literacy workshops
• Health and wellness programs
• Crisis intervention services

Your undergraduate years are a time of exploration, growth, and creative discovery. Join our vibrant community and make memories that will last a lifetime!`
    },
    "life-graduate": {
      title: "Graduate Student Life",
      image: "images/students.svg",
      text: `Graduate student life at Lighthouse Arts University combines intensive artistic practice with scholarly research and professional development.

🏢 Graduate Facilities:

Studio Spaces:
• Individual studio spaces for MFA students
• Shared studios for MA students
• 24/7 access with keycard entry
• Professional-grade equipment and tools
• Climate-controlled storage areas

Research Resources:
• Specialized library collections
• Digital archives and databases
• Research funding opportunities
• Conference presentation support
• Publication assistance

🎓 Academic Experience:

Rigorous Curriculum:
• Advanced studio practice courses
• Art history and theory seminars
• Research methodology training
• Professional practice workshops
• Thesis and dissertation guidance

Faculty Mentorship:
• One-on-one mentoring relationships
• Regular studio visits and critiques
• Collaborative research opportunities
• Professional networking introductions
• Career guidance and support

🌟 Professional Development:

Teaching Opportunities:
• Teaching assistantships available
• Pedagogy training and support
• Classroom management workshops
• Curriculum development experience
• Student evaluation and feedback

Exhibition & Publication:
• Annual graduate student exhibitions
• Peer-reviewed journal opportunities
• Conference presentation funding
• Gallery partnership programs
• Professional portfolio development

🤝 Community & Networking:

Graduate Student Association:
• Peer support and advocacy
• Social events and networking
• Professional development workshops
• Conference planning and coordination
• Alumni connection programs

Visiting Artist Program:
• Weekly visiting artist lectures
• Studio visits and critiques
• Professional networking opportunities
• Industry insight and trends
• Collaborative project possibilities

💰 Financial Support:

Funding Opportunities:
• Teaching and research assistantships
• Merit-based fellowships
• Travel and conference grants
• Equipment and materials funding
• Emergency financial assistance

Professional Benefits:
• Health insurance coverage
• Professional development funds
• Library and facility access
• Technology support and training
• Career services and job placement

🔬 Research & Innovation:

Thesis Projects:
• Independent research supervision
• Interdisciplinary collaboration encouraged
• Community engagement opportunities
• Public presentation requirements
• Professional documentation support

Innovation Labs:
• Access to cutting-edge technology
• Virtual reality and digital media tools
• 3D printing and fabrication equipment
• Collaborative research spaces
• Industry partnership projects

🎯 Career Outcomes:

Alumni Success:
• 95% job placement within 6 months
• Academic positions at top institutions
• Leadership roles in museums and galleries
• Successful freelance and studio practices
• Entrepreneurial ventures and startups

Ongoing Support:
• Lifetime career services access
• Alumni networking opportunities
• Professional development workshops
• Exhibition and publication support
• Continuing education programs

Graduate school is an investment in your future as an artist, scholar, and creative professional. Join our community of dedicated graduate students and faculty!`
    },
    "life-online": {
      title: "Online Student Life",
      image: "images/online.svg",
      text: `Online student life at Lighthouse Arts University creates meaningful connections and engaging experiences in a virtual environment.

💻 Virtual Campus Community:

Online Platforms:
• Interactive learning management system
• Virtual reality campus tours
• Digital student lounges and meeting spaces
• Online gallery exhibitions
• Social media communities and groups

Student Engagement:
• Virtual coffee hours and study sessions
• Online game nights and trivia contests
• Digital art challenges and competitions
• Peer collaboration projects
• Virtual campus events and celebrations

🎨 Creative Collaboration:

Digital Studios:
• Virtual critique sessions
• Online portfolio sharing
• Collaborative digital art projects
• Peer feedback and support groups
• Digital exhibition opportunities

Technology Integration:
• Professional software access and training
• Digital portfolio development tools
• Virtual reality art creation experiences
• Online maker space tutorials
• Cloud-based project collaboration

🌍 Global Community:

International Connections:
• Students from 25+ countries
• Cultural exchange programs
• Global perspective in coursework
• International guest speakers
• Cross-cultural collaboration projects

Time Zone Flexibility:
• Recorded lectures for different schedules
• Flexible assignment deadlines
• Multiple virtual office hours
• Asynchronous discussion forums
• Self-paced learning modules

🤝 Support Services:

Academic Support:
• Online tutoring and study groups
• Virtual academic advising
• Digital library resources
• Technical support 24/7
• Online writing center assistance

Personal Support:
• Virtual counseling services
• Online wellness programs
• Peer mentorship matching
• Digital stress management resources
• Crisis intervention protocols

📱 Student Organizations:

Virtual Clubs:
• Online Student Government Association
• Digital Arts Society
• Virtual Book Club
• Online Gaming Community
• Remote Volunteer Corps

Professional Development:
• Virtual networking events
• Online career fairs
• Digital portfolio workshops
• Remote internship opportunities
• Professional webinar series

🎯 Unique Opportunities:

Flexible Learning:
• Study from anywhere in the world
• Balance work and family commitments
• Accelerated or part-time options
• Self-directed learning pace
• Personalized academic pathways

Technology Skills:
• Advanced digital literacy
• Remote collaboration expertise
• Virtual presentation skills
• Online portfolio management
• Digital marketing and promotion

🌟 Success Stories:

Student Achievements:
• Online students win national competitions
• Virtual exhibitions reach global audiences
• Remote internships with major companies
• Digital art featured in online galleries
• Successful freelance careers launched

Alumni Network:
• Global alumni connections
• Virtual mentorship programs
• Online professional development
• Digital networking opportunities
• Remote collaboration projects

Online learning doesn't mean learning alone. Join our vibrant virtual community and experience the future of arts education!`
    },
    // Additional Alumni Pages
    "alumni-ug": {
      title: "Undergraduate Alumni",
      image: "images/alumni.svg",
      text: `Our undergraduate alumni are making their mark across the creative industries, from emerging artists to established professionals.

🎓 Recent Graduate Success:

Class of 2023 Highlights:
• 94% employed or in graduate school within 6 months
• Average starting salary: $42,000
• 35% pursuing graduate degrees
• 25% working as freelance artists
• 40% employed by creative companies

Career Paths:
• Gallery assistants and museum coordinators
• Graphic designers and web developers
• Art teachers and community educators
• Freelance artists and illustrators
• Creative entrepreneurs and small business owners

🌟 Notable Young Alumni:

Emma Rodriguez '22 - Digital Artist
"My BFA in Digital Arts led to a position at a major gaming company. The technical skills and creative thinking I learned at Lighthouse were exactly what employers were looking for."

Marcus Chen '21 - Art Educator
"Teaching high school art was always my dream. The education courses and student teaching experience at Lighthouse prepared me perfectly for the classroom."

Sofia Patel '20 - Gallery Owner
"I opened my own gallery just two years after graduation. The business courses and entrepreneurship support at Lighthouse gave me the confidence to pursue my vision."

🎨 Creative Achievements:

Exhibitions & Shows:
• Group exhibitions in major cities
• Solo shows in emerging artist galleries
• Art fair participation and sales
• Public art commissions
• Online gallery representation

Awards & Recognition:
• Emerging artist grants and fellowships
• Local and regional art competition winners
• Social media influence and following
• Press coverage and media features
• Peer recognition and collaboration

💼 Professional Development:

Early Career Support:
• Alumni mentorship programs
• Job placement assistance
• Portfolio review services
• Professional development workshops
• Networking event invitations

Continuing Education:
• Graduate school preparation
• Professional certification programs
• Skill-building workshops
• Industry conference attendance
• Online learning opportunities

🤝 Giving Back:

Alumni Involvement:
• Guest lectures and critiques
• Internship and job opportunities
• Scholarship contributions
• Volunteer event support
• Student mentorship programs

Community Impact:
• Local arts organization involvement
• Community workshop leadership
• Public art project participation
• Arts advocacy and policy work
• Cultural event organization

📊 Five-Year Outcomes:

Career Advancement:
• 78% report job satisfaction
• 65% receive promotions or raises
• 45% start their own businesses
• 30% return for graduate degrees
• 85% remain in creative fields

Professional Growth:
• Expanded skill sets and expertise
• Leadership roles and responsibilities
• Industry recognition and awards
• Professional network development
• Continued artistic practice

🎯 Alumni Resources:

Lifetime Benefits:
• Career services access
• Alumni directory and networking
• Professional development workshops
• Exhibition opportunities
• Continuing education discounts

Stay Connected:
• Annual alumni reunion events
• Regional chapter meetings
• Online community platforms
• Newsletter and updates
• Social media groups

Our undergraduate alumni prove that a Lighthouse education launches successful creative careers. Join our network of emerging and established artists!`
    },
    "alumni-graduate": {
      title: "Graduate Alumni",
      image: "images/graduate.svg",
      text: `Our graduate alumni are leaders in the arts, holding prestigious positions in academia, museums, galleries, and creative industries worldwide.

🎓 Advanced Degree Success:

Graduate Outcomes:
• 97% employment rate within 6 months
• Average starting salary: $65,000
• 60% in academic positions
• 25% in museum/gallery leadership
• 15% as independent artists/entrepreneurs

Career Trajectories:
• University professors and department chairs
• Museum curators and directors
• Gallery owners and art dealers
• Arts administrators and policy makers
• Successful studio artists and researchers

🌟 Distinguished Alumni:

Dr. Sarah Kim '15, MFA
"Now a tenured professor at a major university, my MFA from Lighthouse provided the research skills and artistic vision needed for academic success."

Michael Rodriguez '13, MA
"As curator at a prestigious museum, I credit my graduate education at Lighthouse for teaching me to think critically about art and culture."

Dr. Priya Patel '12, Ph.D.
"My doctoral research on contemporary art led to a book deal and speaking engagements worldwide. Lighthouse faculty supported my ambitious research goals."

🏆 Professional Achievements:

Academic Excellence:
• Tenured positions at top universities
• Published research and scholarly articles
• Conference presentations and keynotes
• Grant funding and research awards
• Editorial board appointments

Museum & Gallery Leadership:
• Curator positions at major institutions
• Gallery director and owner roles
• Art fair and exhibition organization
• Collection development and management
• Public programming and education

🎨 Artistic Recognition:

Creative Accomplishments:
• Solo exhibitions in major galleries
• Museum collection acquisitions
• Public art commissions
• Artist residency awards
• International exhibition participation

Awards & Honors:
• MacArthur Fellowship recipients
• Guggenheim Fellowship winners
• National Endowment for the Arts grants
• Fulbright Scholar appointments
• International art prize recipients

💼 Leadership Roles:

Industry Influence:
• Arts organization board members
• Policy advisory committee participation
• Professional association leadership
• Peer review panel service
• Editorial and curatorial committees

Mentorship & Teaching:
• Graduate student supervision
• Visiting artist appointments
• Workshop and masterclass instruction
• Professional development leadership
• Industry conference organization

🌍 Global Impact:

International Reach:
• Alumni working on six continents
• Cross-cultural research and collaboration
• International exhibition curation
• Global arts education initiatives
• Cultural diplomacy and exchange

Research Contributions:
• Groundbreaking scholarly publications
• Innovative artistic methodologies
• Interdisciplinary collaboration
• Social justice and advocacy work
• Technology and arts integration

🤝 Giving Back:

Alumni Engagement:
• Guest lectures and critiques
• Thesis committee participation
• Research collaboration opportunities
• Professional networking facilitation
• Scholarship and funding support

Institutional Support:
• Advisory board participation
• Strategic planning involvement
• Fundraising and development
• Program evaluation and improvement
• Faculty search committee service

📊 Long-term Success:

Career Satisfaction:
• 92% report high job satisfaction
• 85% remain in arts-related fields
• 70% achieve leadership positions
• 55% publish or exhibit regularly
• 40% mentor emerging professionals

Professional Growth:
• Continued artistic development
• Expanded research interests
• Leadership skill development
• International recognition
• Industry influence and impact

🎯 Graduate Alumni Network:

Exclusive Benefits:
• Advanced professional development
• Research collaboration opportunities
• Exhibition and publication support
• Speaking engagement facilitation
• Grant writing and funding assistance

Ongoing Connections:
• Annual graduate alumni symposium
• Research presentation opportunities
• Professional mentorship programs
• International conference networking
• Collaborative project development

Our graduate alumni are shaping the future of the arts through their scholarship, creativity, and leadership. Join this distinguished community of arts professionals!`
    },
    "alumni-online": {
      title: "Online Program Alumni",
      image: "images/online.svg",
      text: `Our online program alumni demonstrate that distance learning can lead to exceptional career outcomes and creative success.

💻 Digital Success Stories:

Online Graduate Outcomes:
• 93% employment rate within 6 months
• Average salary increase: 35% post-graduation
• 50% career advancement within 2 years
• 40% start their own businesses
• 30% transition to new creative fields

Flexible Career Paths:
• Remote creative professionals
• Freelance artists and designers
• Online educators and trainers
• Digital marketing specialists
• E-commerce and online gallery owners

🌟 Notable Online Alumni:

Jessica Martinez '22, BA Digital Media Arts
"Studying online while working full-time allowed me to transition from corporate to creative. Now I run a successful digital design agency."

David Chen '21, MA Arts Administration
"The online format let me continue working at a museum while earning my degree. I was promoted to director shortly after graduation."

Maria Rodriguez '20, Certificate Digital Design
"The online certificate program gave me the skills to freelance while raising my children. I now have clients worldwide."

🎨 Creative Achievements:

Digital Innovation:
• Award-winning web design and development
• Viral social media campaigns
• Successful online art sales
• Digital exhibition curation
• Virtual reality art experiences

Entrepreneurial Success:
• Online gallery and marketplace creation
• Digital art education platforms
• Creative consulting businesses
• E-commerce and product design
• Online workshop and course development

💼 Professional Advantages:

Remote Work Skills:
• Advanced digital collaboration
• Virtual project management
• Online presentation expertise
• Digital portfolio development
• Remote client relationship management

Technology Proficiency:
• Professional software mastery
• Digital marketing and promotion
• Online business development
• Virtual event planning
• Digital content creation

🌍 Global Opportunities:

International Reach:
• Clients and collaborators worldwide
• Cross-cultural project experience
• Global market understanding
• International online exhibitions
• Virtual cultural exchange

Flexible Lifestyle:
• Work-life balance optimization
• Location independence
• Family-friendly career options
• Reduced commuting and travel
• Sustainable work practices

🤝 Online Community:

Virtual Networking:
• Global alumni connections
• Online professional groups
• Virtual mentorship programs
• Digital collaboration projects
• Remote work opportunities

Continued Learning:
• Online professional development
• Virtual conference participation
• Digital skill enhancement
• Remote workshop attendance
• Online certification programs

📊 Career Impact:

Professional Growth:
• 80% report increased job satisfaction
• 75% achieve better work-life balance
• 65% increase their earning potential
• 55% start their own businesses
• 45% work with international clients

Skill Development:
• Advanced digital literacy
• Remote collaboration expertise
• Online marketing proficiency
• Virtual presentation skills
• Digital portfolio management

🎯 Unique Advantages:

Online Learning Benefits:
• Self-directed learning skills
• Time management expertise
• Technology adaptation ability
• Independent problem-solving
• Virtual communication proficiency

Career Flexibility:
• Remote work opportunities
• Freelance and contract options
• International client access
• Flexible scheduling capability
• Location independence

🌟 Success Metrics:

Alumni Satisfaction:
• 95% would recommend online programs
• 88% report meeting career goals
• 82% continue professional development
• 76% mentor other online students
• 70% pursue additional online education

Professional Recognition:
• Industry awards and recognition
• Client testimonials and referrals
• Peer acknowledgment and collaboration
• Media coverage and features
• Speaking engagement invitations

🤝 Ongoing Support:

Alumni Services:
• Lifetime career counseling
• Online networking platforms
• Virtual professional development
• Digital portfolio hosting
• Remote job placement assistance

Community Engagement:
• Online alumni events
• Virtual guest speaking opportunities
• Digital mentorship programs
• Online exhibition participation
• Remote volunteer opportunities

Our online alumni prove that quality arts education transcends physical boundaries. Join our global community of successful online graduates!`
    }
  };

  if (blogData[id]) {
    blogTitle.textContent = blogData[id].title;
    blogImage.src = blogData[id].image;
    blogText.innerHTML = blogData[id].text;
    blogSection.style.display = "block";
    document.querySelector(".image-section").style.display = "none";
    document.querySelector(".info-section").style.display = "none";
    document.querySelector(".study-section").style.display = "none";
    document.querySelector(".sports-section").style.display = "none";
    document.querySelector(".news-section").style.display = "none";
  }
}

function returnToHome() {
  document.getElementById("blog-view").style.display = "none";
  document.querySelector(".image-section").style.display = "block";
  document.querySelector(".info-section").style.display = "flex";
  document.querySelector(".study-section").style.display = "flex";
  document.querySelector(".sports-section").style.display = "block";
  document.querySelector(".news-section").style.display = "flex";
}