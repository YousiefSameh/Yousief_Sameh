"use client";

import StaggeredMenu, { StaggeredMenuItem, StaggeredMenuSocialItem } from "./StaggeredMenu";

const menuItems: StaggeredMenuItem[] = [
  {
    label: "HOME",
    ariaLabel: "Navigate to home page",
    link: "/home",
    subItems: [
      { label: "About", link: "#about" },
      { label: "Age: Feature or Bug?", link: "#age" },
      { label: "Services", link: "/#services" },
      { label: "Projects", link: "/#projects" },
      { label: "Contact", link: "/#contact" },
    ],
  },
  {
    label: "PROJECTS",
    ariaLabel: "View our projects",
    link: "/projects",
    subItems: [
      { label: "Featured Projects", link: "/projects/#featured-projects" },
      { label: "All Projects", link: "/projects/#all-projects" },
      { label: "Let's Start a Project", link: "/projects/#start-project" },
    ],
  },
  {
    label: "BLOGS",
    ariaLabel: "Read our blogs",
    link: "/blogs",
    subItems: [
      { label: "Famous Blogs", link: "/blogs/#famous-blogs" },
      { label: "All Blogs", link: "/blogs/#all-blogs" },
    ],
  },
  {
    label: "CONTACT",
    ariaLabel: "Get in touch with us",
    link: "/contact",
    subItems: [
      { label: "Get in Touch", link: "/contact/#get-in-touch" },
      { label: "Contact Form", link: "/contact/#contact-form" },
      { label: "Contact Info", link: "/contact/#contact-info" },
    ],
  },
];

const socialItems: StaggeredMenuSocialItem[] = [
  { label: "Facebook", link: "https://www.facebook.com/yousief.sameh.2025" },
  { label: "LinkedIn", link: "https://www.linkedin.com/in/yousiefsameh/" },
  { label: "GitHub", link: "https://github.com/YousiefSameh" },
  { label: "Instagram", link: "https://www.instagram.com/yousief.sameh/" },
];

export function Header() {
  return (
    <StaggeredMenu
      position="right"
      colors={[
        "oklch(0.7390 0.1516 166.9408)",
        "oklch(88.03% 0.1347 86.064)",
        "oklch(0.4173 0.1177 249.8765)",
      ]}
      items={menuItems}
      socialItems={socialItems}
      displaySocials
      displayItemNumbering
      logoUrl="/me.jpg"
      menuButtonColor="oklch(0.7390 0.1516 166.9408)"
      accentColor="oklch(0.7390 0.1516 166.9408)"
      isFixed
      changeMenuColorOnOpen
    />
  );
}

