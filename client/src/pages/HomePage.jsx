import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { profile } from '../data/profile';
import { useFetch } from '../hooks/useFetch';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Projects from '../components/sections/Projects';
import Skills from '../components/sections/Skills';
import Contact from '../components/sections/Contact';

export default function HomePage() {
  const { hash, key } = useLocation();
  const projects = useFetch('/projects');
  const skills = useFetch('/skills');

  useEffect(() => {
    document.title = `${profile.name} — ${profile.role}`;
  }, []);

  // React Router tidak menggulir ke #section secara otomatis, jadi dilakukan di sini
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0 });
  }, [hash, key]);

  return (
    <>
      <Hero projects={projects} />
      <About
        projectCount={projects.data?.length}
        skillCount={skills.data?.length}
        loading={projects.loading || skills.loading}
      />
      <Projects projects={projects.data} loading={projects.loading} error={projects.error} onRetry={projects.retry} />
      <Skills skills={skills.data} loading={skills.loading} error={skills.error} onRetry={skills.retry} />
      <Contact />
    </>
  );
}
