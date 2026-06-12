// ---------- Navbar titles
const enNavbarData = {
  title: " Your name ",
  Home: "Home",
  Publications: "Publications",
  Research: "Research",
  Jobs: "Jobs",
  Contact: "Contact",
  cv: "CV",
};

// ---------- Home page data
const enHomePageData = {
  name: "Grace Y. Xu",
  jobTitle: "she/her",
  home_title: "About me",
  home_content: `
  <div>
    <p> Hi! Welcome to my personal website. I'm Grace, a second-year Ph.D. student in the Curriculum, Instruction, and Science of Learning program at the University at Buffalo. 
    My master's degree was in Learning Design and Technology at Stanford University, and I double majored in Elementary Education and Child Development during my undergrad at Vanderbilt University. 
    My research interest is in exploring how young children, particularly those in grades K-2, interact with technology in classroom settings. I'm also interested in designing (and researching) technology-enhanced learning environments that empower young students to learn about the world and about themselves. 
    </p>
    <h2 class='title'> Key research interests </h2>
    <ul>
      <li> Learning sciences</li>
      <li> Early childhood/elementary education </li>
      <li> Design-based research </li>
      <li> Educational technology </li>
    </ul>
  </div>
  `,
};

// ---------- Publications page data
const enPublicationsPageData = {
  type_one_title: "Journal Papers",

  type_one_items: [
    {
      title: `Cybersecurity Matters for Primary School Students: A Scoping Review of the Trends, Challenges, and Opportunities`,
      abstract: ``,
      date: "",
      link: "https://ieeexplore.ieee.org/document/10977735",
      github: "",
      download: "",
      writers: ["<b>Xu, Y.</b> and Li, H"],
    },
  ],

  type_two_title: "Under Review",
  type_two_items: [
    {
      title: ``,
      abstract: ``,
      date: "",
      link: "",
      github: "",
      writers: [],
    },
  ],

  type_three_title: "Book Chapters",
  type_three_items: [
    {
      title: ``,
      abstract: ``,
      date: "",
      link: "",
      github: "",
      writers: [],
    },
  ],

  type_four_title: "",
  type_four_items: [
    {
      title: ``,
      abstract: ``,
      date: "",
      link: "",
      github: "",
      writers: [],
    },
  ],
};

// ---------- Research page data
const enResearchPageData = {
  title: "Research",
  content: `
    <div class='research_content'>
        <p> My research goal is to combine the three major sub-fields of the Computational Social Science, including Social Media Data Analysis, Network Analysis, and Agent-based Modeling, to study various social science problems. Below you can find a summary of my past and current projects.</p>
        <br />
        <h4 style="font-size: 1.1rem "> Identifying and Characterizing US Domestic Ideological Extremists </h4>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas purus viverra accumsan in nisl nisi. Arcu cursus vitae congue mauris rhoncus aenean vel elit scelerisque. In egestas erat imperdiet sed euismod nisi porta lorem mollis. Morbi tristique senectus et netus. Mattis pellentesque id nibh tortor id aliquet lectus proin. Sapien faucibus et molestie ac feugiat sed lectus vestibulum. Ullamcorper velit sed ullamcorper morbi tincidunt ornare massa eget. Dictum varius duis at consectetur lorem. Nisi vitae suscipit tellus mauris a diam maecenas sed enim. Velit ut tortor pretium viverra suspendisse potenti nullam. Et molestie ac feugiat sed lectus. Non nisi est sit amet facilisis magna. Dignissim diam quis enim lobortis scelerisque fermentum. Odio ut enim blandit volutpat maecenas volutpat. Ornare lectus sit amet est placerat in egestas erat. Nisi vitae suscipit tellus mauris a diam maecenas sed. Placerat duis ultricies lacus sed turpis tincidunt id aliquet.</p>
        <img src='../files/images/research.png' />
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas purus viverra  accumsan in nisl nisi. Arcu cursus vitae congue mauris rhoncus aenean vel elit scelerisque. In egestas erat <br /> imperdiet sed euismod nisi porta lorem mollis. Morbi tristique senectus et netus. Mattis pellentesque id nibh tortor id aliquet <br /> lectus proin. Sapien faucibus et molestie ac feugiat sed lectus vestibulum. Ullamcorper velit sed ullamcorper morbi tincidunt ornare massa eget. Dictum varius duis at consectetur lorem. Nisi vitae suscipit tellus mauris a diam maecenas sed enim. Velit ut tortor pretium viverra suspendisse potenti nullam. Et molestie ac feugiat sed lectus. Non nisi est sit amet facilisis magna. Dignissim diam quis enim lobortis scelerisque fermentum. Odio ut enim blandit volutpat maecenas volutpat. Ornare lectus sit amet est placerat in egestas erat. Nisi vitae suscipit tellus mauris a diam maecenas sed. Placerat duis ultricies lacus sed turpis tincidunt id aliquet.</p>
    </div>
  `,
};

// ---------- Jobs page data
const enJobsPageData = {
  title: "Jobs",
  items: [
    {
      title: `Job title`,
      company: "Company name",
      startData: "20 April 2019",
      endDate: "20 April 2022",
      location: "Berlin",
      abstract:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas purus viverra accumsan in nisl nisi. Arcu cursus vitae congue mauris rhoncus aenean vel elit scelerisque. In egestas erat imperdiet sed euismod nisi porta lorem mollis. Morbi tristique senectus et netus.",
      achievements: ["achievement 1", "achievement 2", "achievement 3"],
    },
    {
      title: `Job title`,
      company: "Company name",
      startData: "20 April 2019",
      endDate: "",
      location: "Berlin",
      abstract:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas purus viverra accumsan in nisl nisi. Arcu cursus vitae congue mauris rhoncus aenean vel elit scelerisque. In egestas erat imperdiet sed euismod nisi porta lorem mollis. Morbi tristique senectus et netus.",
      achievements: ["achievement 1", "achievement 2"],
    },
  ],
};
