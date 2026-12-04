<script>
  let { name, id, description, stack, githubUrl, liveUrl } = $props();

  // Only show the links a project has: some aren't hosted anywhere.
  const links = $derived(
    [
      { label: "GitHub", href: githubUrl },
      { label: "Live version", href: liveUrl },
    ].filter((link) => link.href),
  );
</script>

<section {id} data-scrollable-section="true" class="border-b-4 border-zinc-800 last:border-0">
  <h3 class="p-4 sm:p-10 border-b-2 border-zinc-800">{name}</h3>
  <div class="p-4 sm:p-10 border-b-2 border-zinc-800">
    <h4 class="pb-2 sm:pb-8">Description</h4>
    <!-- A paragraph is plain text, or a list of pieces of text and { label, href } links. -->
    <!-- Its links are external URLs, which resolve() is not for. -->
    <!-- eslint-disable svelte/no-navigation-without-resolve -->
    <div class="flex flex-col gap-4">
      {#each description as paragraph (paragraph)}
        <p>
          {#each [paragraph].flat() as part, i (i)}
            {#if typeof part === "string"}
              {part}
            {:else}
              <a
                href={part.href}
                target="_blank"
                rel="noreferrer"
                class="underline sm:hover:text-zinc-700"
              >
                {part.label}
              </a>
            {/if}
          {/each}
        </p>
      {/each}
    </div>
    <!-- eslint-enable svelte/no-navigation-without-resolve -->
  </div>
  <div class="p-4 sm:p-10 border-b-2 border-zinc-800">
    <h4 class="pb-2 sm:pb-8">Stack</h4>
    <div class="flex flex-row flex-wrap gap-2">
      {#each stack as item (item)}
        <div class="p-2 sm:p-4 border border-zinc-800">{item}</div>
      {/each}
    </div>
  </div>
  <!-- Project links are always external URLs, which resolve() is not for. -->
  <!-- eslint-disable svelte/no-navigation-without-resolve -->
  <div class="grid grid-flow-col auto-cols-fr">
    {#each links as link (link.label)}
      <a
        href={link.href}
        target="_blank"
        rel="noreferrer"
        class="py-2 sm:py-6 text-center underline border-l-2 first:border-l-0 border-zinc-800 sm:hover:bg-zinc-800 sm:hover:text-bg"
      >
        {link.label}
      </a>
    {/each}
  </div>
  <!-- eslint-enable svelte/no-navigation-without-resolve -->
</section>
