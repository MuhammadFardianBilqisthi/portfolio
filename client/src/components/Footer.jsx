import SocialLinks from './SocialLinks';
import { ArrowUpIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="container-page flex justify-center py-10 sm:justify-end">
        <div className="flex items-center gap-2">
          <SocialLinks />
          <button type="button" onClick={() => window.scrollTo({ top: 0 })} className="btn btn-outline ml-2 !px-4 !py-2">
            <ArrowUpIcon className="size-4" /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
