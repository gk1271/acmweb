import { useQuery } from "@tanstack/react-query";

// Types
export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  imageUrl: string;
  category: "Technical" | "Non-Technical" | "Workshop" | "Hackathon";
}

export interface ExecomMember {
  id: string;
  name: string;
  role: string;
  category: string;
  imageUrl?: string;
  linkedin?: string;
  github?: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: string;
}

// Mock Data
const MOCK_EVENTS: Event[] = [
  {
    id: "e1",
    title: "HackOdyssey 2024",
    date: "March 15, 2024",
    time: "09:00 AM - 09:00 PM",
    location: "Main Auditorium, ASIET",
    description: "A 12-hour intense hackathon focusing on AI and Web3 solutions. Join us to build innovative projects, win exciting prizes, and network with industry experts. Food and beverages will be provided.",
    imageUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=600&fit=crop", // hackathon laptop code
    category: "Hackathon"
  },
  {
    id: "e2",
    title: "Intro to Cloud Computing",
    date: "April 5, 2024",
    time: "10:00 AM - 01:00 PM",
    location: "Seminar Hall II",
    description: "A comprehensive workshop on AWS and Azure fundamentals. Learn how to deploy your first full-stack application to the cloud with hands-on guidance from certified cloud architects.",
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop", // cloud tech abstract
    category: "Workshop"
  },
  {
    id: "e3",
    title: "Tech Talk: Future of AI",
    date: "April 20, 2024",
    time: "02:00 PM - 04:00 PM",
    location: "Virtual (Google Meet)",
    description: "An exclusive tech talk featuring leading AI researchers discussing the impact of Large Language Models and generative AI on the future of software engineering.",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop", // AI brain tech
    category: "Technical"
  },
  {
    id: "e4",
    title: "Code Debugging Contest",
    date: "May 10, 2024",
    time: "11:00 AM - 02:00 PM",
    location: "Computer Lab 4",
    description: "Test your problem-solving skills in our thrilling code debugging contest. Find and fix bugs in complex C++ and Python algorithms to win the 'Master Debugger' title.",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop", // code screen
    category: "Technical"
  },
  {
    id: "e5",
    title: "UI/UX Design Bootcamp",
    date: "May 25, 2024",
    time: "09:30 AM - 03:30 PM",
    location: "Design Studio",
    description: "Learn the principles of user-centered design, typography, and wireframing using Figma. Perfect for developers wanting to improve their frontend aesthetics.",
    imageUrl: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop", // design layout
    category: "Workshop"
  },
  {
    id: "e6",
    title: "Annual Tech Fest Info Session",
    date: "June 2, 2024",
    time: "04:00 PM - 05:00 PM",
    location: "Main Auditorium",
    description: "Join us for the official unveiling of the themes, events, and schedules for this year's Annual Tech Fest. Meet the organizing committee and find out how to participate.",
    imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop", // tech conference
    category: "Non-Technical"
  }
];

const MOCK_EXECOM: ExecomMember[] = [
  // 1. Faculty Sponsor
  { id: "x1", name: "Dr. Ramani Bhai V", role: "", category: "Faculty Sponsor", imageUrl: "/ramani-bhai.jpg" },

  // 2. Mentors
  { id: "x2", name: "Dr. Sanjuna KR", role: "", category: "Mentors", imageUrl: "/sanjuna.jpg" },
  { id: "x3", name: "Ms. Alsha Thomas", role: "", category: "Mentors", imageUrl: "/alsha.jpg" },

  // 3. Executive Committee
  { id: "x4", name: "Meenakshi Thrideep", role: "Chairperson", category: "Executive Committee", imageUrl: "/meenakshi.jpg" },
  { id: "x5", name: "Mridul Dev", role: "Vice Chairperson", category: "Executive Committee", imageUrl: "/mridul.jpg" },
  { id: "x6", name: "Midhun Seemkumar", role: "Secretary", category: "Executive Committee", imageUrl: "/midhun.jpg" },
  { id: "x7", name: "Thobiyas M Babu", role: "Treasurer", category: "Executive Committee", imageUrl: "/thobiyas.jpg" },

  // 4. Event Coordinators
  { id: "x8", name: "Rohith Rajeevan", role: "Lead", category: "Event Coordinators", imageUrl: "/rohith.jpg" },
  { id: "x9", name: "Pavithra S", role: "Lead", category: "Event Coordinators", imageUrl: "/pavithra.jpg" },
  { id: "x10", name: "Evana Christa Rodrigues", role: "Co-Lead", category: "Event Coordinators", imageUrl: "/evana.jpg" },
  { id: "x11", name: "Amrutha Vijayan", role: "Co-Lead", category: "Event Coordinators", imageUrl: "/amrutha.jpg" },
  { id: "x12", name: "Nobin Civi", role: "Co-Lead", category: "Event Coordinators", imageUrl: "/nobin.jpg" },

  // 5. Tech Team
  { id: "x13", name: "Vandhana S", role: "Lead", category: "Tech Team", imageUrl: "/vandhana.jpg" },
  { id: "x14", name: "Paul Saju", role: "Co-Lead", category: "Tech Team", imageUrl: "/paul.jpg" },
  { id: "x15", name: "Vasudev Menon", role: "Co-Lead", category: "Tech Team", imageUrl: "/vasudev.jpg" },
  { id: "x16", name: "Arsha S Nair", role: "Co-Lead", category: "Tech Team", imageUrl: "/arsha.jpg" },

  // 6. Media Team
  { id: "x17", name: "Sidharth Santhosh", role: "Lead", category: "Media Team", imageUrl: "/sidharth.jpg" },
  { id: "x18", name: "Balamurugan", role: "Co-Lead", category: "Media Team", imageUrl: "/bala.jpg" },
  { id: "x19", name: "Vyshnav Jayakumar", role: "Co-Lead", category: "Media Team", imageUrl: "/vyshnav.jpg" },
  { id: "x20", name: "Muhammed Fayiz", role: "Co-Lead", category: "Media Team", imageUrl: "/fayiz.jpg" },
  { id: "x21", name: "Sana Fathima Salim", role: "Co-Lead", category: "Media Team", imageUrl: "/sana.jpg" },

  // 7. Web Team
  { id: "x22", name: "Gautham Krishna", role: "Lead", category: "Web Team", imageUrl: "/gautham.jpg" },
  { id: "x23", name: "Roshan Varghese", role: "Co-Lead", category: "Web Team", imageUrl: "/roshan.jpg" },
  { id: "x24", name: "Sanjana Elizabeth KV", role: "Co-Lead", category: "Web Team", imageUrl: "/sanjana.jpg" },
  { id: "x25", name: "Muhammed Nihal", role: "Co-Lead", category: "Web Team", imageUrl: "/nihal.jpg" },
  { id: "x26", name: "Bhadra A Nair", role: "Co-Lead", category: "Web Team", imageUrl: "/bhadra.jpg" },

  // 8. Membership Chair
  { id: "x27", name: "CR Krishna", role: "Lead", category: "Membership Chair", imageUrl: "/krishna.jpg" },
  { id: "x28", name: "Nandhana S Nair", role: "Co-Lead", category: "Membership Chair", imageUrl: "/nandhana.jpg" },

  // 9. PR Team
  { id: "x29", name: "Sony Sebastian", role: "Lead", category: "PR Team", imageUrl: "/sony.jpg" },
  { id: "x30", name: "S Padmanabhan", role: "Co-Lead", category: "PR Team", imageUrl: "/padmanabhan.jpg" },
];

const MOCK_BENEFITS: Benefit[] = [
  {
    id: "b1",
    title: "Global Network",
    description: "Connect with computing professionals and students worldwide through the international ACM network.",
    icon: "globe"
  },
  {
    id: "b2",
    title: "Digital Library Access",
    description: "Get exclusive access to the ACM Digital Library, the world's most comprehensive database of computing literature.",
    icon: "book"
  },
  {
    id: "b3",
    title: "Skill Development",
    description: "Participate in hands-on workshops, bootcamps, and technical sessions to enhance your programming skills.",
    icon: "code"
  },
  {
    id: "b4",
    title: "Career Opportunities",
    description: "Access exclusive job boards, career fairs, and networking events with top tech companies.",
    icon: "briefcase"
  },
  {
    id: "b5",
    title: "Mentorship",
    description: "Get guided by experienced seniors and faculty members to navigate your tech career effectively.",
    icon: "users"
  },
  {
    id: "b6",
    title: "Competitions",
    description: "Represent the college in national and international hackathons and competitive programming contests.",
    icon: "award"
  }
];

// Hooks
export function useEvents() {
  return useQuery({
    queryKey: ["events"],
    queryFn: async () => {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 800));
      return MOCK_EVENTS;
    }
  });
}

export function useExecom() {
  return useQuery({
    queryKey: ["execom"],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 600));
      return MOCK_EXECOM;
    }
  });
}

export function useBenefits() {
  return useQuery({
    queryKey: ["benefits"],
    queryFn: async () => {
      return MOCK_BENEFITS;
    }
  });
}
