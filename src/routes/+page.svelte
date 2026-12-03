<script>
  import { onMount } from "svelte";

  import About from "../components/About.svelte";
  import Project from "../components/Project.svelte";
  import Nav from "../components/layout/Nav.svelte";
  import Skills from "../components/Skills.svelte";

  import { projects } from "../data/projects.js";

  onMount(() => {
    const bullets = document.querySelectorAll("li > div");
    const sections = document.querySelectorAll("[data-scrollable-section=true]");

    const isScrolledToBottom = () => {
      const scrollableElement = document.documentElement;
      const isScrolledToBottom =
        scrollableElement.scrollTop + scrollableElement.clientHeight >=
        scrollableElement.scrollHeight;

      return isScrolledToBottom;
    };

    const handleScroll = () => {
      let scrollPosition = window.scrollY;
      let closestIndex = 0;
      let smallestPositiveDistance = Infinity;

      const stickyHeadingHeight = document.querySelector("[data-sticky-heading=true]").offsetHeight;

      for (let i = 0; i < sections.length; i++) {
        if (isScrolledToBottom()) {
          closestIndex = sections.length - 1;
          break;
        } else {
          let distanceFromTop =
            sections[i].offsetTop + sections[i].offsetHeight - scrollPosition - stickyHeadingHeight;

          if (distanceFromTop > 0 && distanceFromTop < smallestPositiveDistance) {
            smallestPositiveDistance = distanceFromTop;
            closestIndex = i;
          }
        }
      }

      bullets.forEach((bullet) => {
        bullet.classList.remove("bg-zinc-800");
      });

      bullets[closestIndex].classList.add("bg-zinc-800");
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  });
</script>

<svelte:head>
  <title>Alec Hamilton - Senior Software Engineer</title>
  <link rel="canonical" href="https://alechamilton.net/" />
  <meta
    name="description"
    content="Alec Hamilton, senior software engineer. Projects: {projects
      .map((project) => project.name)
      .join(', ')}."
  />
</svelte:head>

<main class="sm:grid grid-cols-5">
  <div class="col-span-3">
    <About />
    <Skills />
    <h2 class="p-4 sm:p-10 sticky top-0 bg-bg border-b-4 border-zinc-800">Projects</h2>
    {#each projects as project (project.id)}
      <Project {...project} />
    {/each}
  </div>
  <Nav />
</main>
