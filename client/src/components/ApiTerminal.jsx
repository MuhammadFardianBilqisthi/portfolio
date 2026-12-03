import { Link } from 'react-router';
import { API_URL } from '../lib/api';
import { useTypedText } from '../hooks/useTypedText';

const MAX_TECH = 2; // sisanya ditulis "…+N" agar baris tidak terpotong

// Potongan JSON berwarna; nilai string judul bisa diklik menuju studi kasus
const Key = ({ children }) => <span className="text-zinc-300">"{children}"</span>;
const Str = ({ children }) => <span className="text-accent-300">"{children}"</span>;
const Num = ({ children }) => <span className="text-amber-200">{children}</span>;
const Punct = ({ children }) => <span className="text-zinc-400">{children}</span>;

function JsonOutput({ projects }) {
  return (
    <pre className="mt-3 overflow-x-auto whitespace-pre text-zinc-300">
      <Punct>{'{'}</Punct>
      {'\n  '}
      <Key>data</Key>
      <Punct>: [</Punct>
      {projects.map((project, index) => {
        const tech = project.techStack.slice(0, MAX_TECH);
        const rest = project.techStack.length - tech.length;
        return (
          <span key={project.id}>
            {'\n    '}
            <Punct>{'{ '}</Punct>
            <Key>id</Key>
            <Punct>: </Punct>
            <Num>{project.id}</Num>
            <Punct>,</Punct>
            {'\n      '}
            <Key>title</Key>
            <Punct>: </Punct>
            <Link to={`/projects/${project.id}`} className="underline decoration-accent-300/40 underline-offset-4 hover:decoration-accent-300">
              <Str>{project.title}</Str>
            </Link>
            <Punct>,</Punct>
            {'\n      '}
            <Key>techStack</Key>
            <Punct>: [</Punct>
            {tech.map((item, techIndex) => (
              <span key={item}>
                <Str>{item}</Str>
                {techIndex < tech.length - 1 && <Punct>, </Punct>}
              </span>
            ))}
            {rest > 0 && <Punct>{`, …+${rest}`}</Punct>}
            <Punct>]</Punct>
            {' '}
            <Punct>{index < projects.length - 1 ? '},' : '}'}</Punct>
          </span>
        );
      })}
      {'\n  '}
      <Punct>]</Punct>
      {'\n'}
      <Punct>{'}'}</Punct>
    </pre>
  );
}

// Panel bergaya terminal yang menampilkan respons ASLI dari GET /projects milik server sendiri
export default function ApiTerminal({ projects, loading, error, durationMs }) {
  const command = `curl ${API_URL}/projects`;
  const { typed, isDone } = useTypedText(command);

  let output = null;
  if (isDone) {
    if (loading) {
      output = <p className="mt-3 text-zinc-400">menunggu respons…</p>;
    } else if (error) {
      output = <p className="mt-3 text-red-400">curl: gagal terhubung ke server ({error.message})</p>;
    } else {
      output = (
        <>
          <p className="mt-3 text-xs">
            <span className="text-emerald-400">HTTP 200 OK</span>
            <span className="text-zinc-400">
              {' · '}
              {durationMs} ms · application/json
            </span>
          </p>
          <JsonOutput projects={projects} />
        </>
      );
    }
  }

  return (
    <figure className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 font-mono text-[12.5px] leading-relaxed text-zinc-200 shadow-2xl shadow-zinc-900/25 sm:text-[13px]">
      <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-3 rounded-full bg-zinc-700" />
          <span className="size-3 rounded-full bg-zinc-700" />
          <span className="size-3 rounded-full bg-zinc-700" />
        </span>
        <figcaption className="ml-2 truncate text-xs text-zinc-400">GET /projects · data langsung dari API saya</figcaption>
      </div>
      <div className="min-h-[19rem] p-4 sm:p-5">
        <p className="break-all">
          <span aria-hidden="true" className="mr-2 text-accent-400 select-none">$</span>
          <span className="sr-only">{command}</span>
          <span aria-hidden="true">{typed}</span>
          {!isDone && <span aria-hidden="true" className="animate-blink ml-px inline-block h-[1.1em] w-[7px] translate-y-[3px] bg-zinc-300" />}
        </p>
        <div aria-live="polite">{output}</div>
      </div>
    </figure>
  );
}
