const Footer = () => {
  return (
    <footer className="bg-stone-900 w-full text-white underline flex flex-col gap-2 justify-center items-center pb-5 pt-5">
      <a href="https://x.com/octaflip" className="hover:underline">
        Follow us on X
      </a>
      <a
        href="https://docs.google.com/forms/d/e/1FAIpQLSfwWE3Go925wiOowRlRLkZ-9s7BZ1b2Ia1IXa6-eAPU-Dj95Q/viewform?usp=sharing"
        className="hover:underline"
      >
        Fill feedback form
      </a>
    </footer>
  );
};

export default Footer;
