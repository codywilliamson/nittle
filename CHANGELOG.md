# Changelog

All notable changes to nittle are documented here. This project follows [semantic versioning](https://semver.org).

## [0.34.1](https://github.com/codywilliamson/nittle/compare/v0.34.0...v0.34.1) (2026-12-09)


### Bug Fixes

* **deps:** drop stale web overrides below astro minimums ([ea56984](https://github.com/codywilliamson/nittle/commit/ea5698459c5afcbfa4380e00890a415ca6c005c9))
* **deps:** override demos cross-spawn to &gt;=7.1.1 ([d9bb543](https://github.com/codywilliamson/nittle/commit/d9bb543405a0832f52da52f4c856ce6e9a01d564))
* **deps:** update root dev deps and patch security advisories ([d76631a](https://github.com/codywilliamson/nittle/commit/d76631ae1dd607883ba7180faee2d2d3c9dc927a))
* **deps:** update web astro and starlight deps ([58f8c09](https://github.com/codywilliamson/nittle/commit/58f8c09e4c90e4dc12b03525496f93f7c10cda44))

## [0.34.0](https://github.com/codywilliamson/nittle/compare/v0.33.0...v0.34.0) (2026-10-30)


### Features

* **build:** capture launch feature stills on a showcase fixture ([8c59d1e](https://github.com/codywilliamson/nittle/commit/8c59d1e5d57088321adad6ddc635ea264dd95b86))
* **build:** publish launch feature stills ([885acae](https://github.com/codywilliamson/nittle/commit/885acae2f8907b5136a7a8df77f9107bb26e1b84))
* **build:** publish the codenav short and poster ([66559e1](https://github.com/codywilliamson/nittle/commit/66559e1cd55e588f9ea8d68991b0f55e6f8c7904))
* **build:** record launch demo takes and reorder the reel ([b486c2c](https://github.com/codywilliamson/nittle/commit/b486c2c67948325fee2a912e794009a0e464c3b3))


### Bug Fixes

* **cli:** describe the stop hook accurately in help ([8bd0785](https://github.com/codywilliamson/nittle/commit/8bd0785f221e4fc85e8b1fba9e999294b40e7bfc))
* **cli:** describe what doctor actually checks ([46c15d1](https://github.com/codywilliamson/nittle/commit/46c15d134808d749ab3f4dca496142f68d3ade94))
* **parser:** route web.config to the c# adapter ([4668687](https://github.com/codywilliamson/nittle/commit/46686872cb93d77fb5fa34b318fe15b068723b34))
* **server:** describe reply_to_comment as it behaves ([f701e61](https://github.com/codywilliamson/nittle/commit/f701e61cba1b837c339c0897cb94dfcc49741b1f))
* **server:** honor NITTLE_NO_UPDATE_CHECK in the update badge ([ea6c9d8](https://github.com/codywilliamson/nittle/commit/ea6c9d832a28d5aa3dfc4a16558d531c144125bc))
* **store:** make a repeat cancel_review a no-op ([899a751](https://github.com/codywilliamson/nittle/commit/899a751897444dad78ac68b952a94ad3c10d668d))
* **store:** mark comments stale when their line content moves ([321244a](https://github.com/codywilliamson/nittle/commit/321244aaac72282acbfe80ec30fdb8107b7d0cc5))
* **types:** add the review id to ReviewOutcomeRequest ([b443d9c](https://github.com/codywilliamson/nittle/commit/b443d9cee1b3a0f88dfd17b8e52939d34680541a))

## [0.33.0](https://github.com/codywilliamson/nittle/compare/v0.32.1...v0.33.0) (2026-10-29)


### Features

* **web:** add og:video for the walkthrough reel ([8557fca](https://github.com/codywilliamson/nittle/commit/8557fcadf926d887313e82bdd88b94fe82513b9c))


### Bug Fixes

* **build:** bump demos fast-uri for advisories ([ce948d1](https://github.com/codywilliamson/nittle/commit/ce948d1185940f514b1a1b52596ce123669c61d3))
* **build:** bump dompurify, vite, mcp sdk and zod for advisories ([6d8824b](https://github.com/codywilliamson/nittle/commit/6d8824b6a34b13fedca0c1903160a6250d1b465b))
* **build:** override @hono/node-server and node-forge for advisories ([84e5b97](https://github.com/codywilliamson/nittle/commit/84e5b9797d48c7b926c627f2eb75b35205f60957))
* **build:** override web vite and zod for advisories ([fb97818](https://github.com/codywilliamson/nittle/commit/fb978185fa355df313d6dfa79fdd450a188d1341))
* **build:** pin web undici to 8.12.3 for advisories ([77e7427](https://github.com/codywilliamson/nittle/commit/77e7427fcdd06bd84229488f415cadb4585d1973))
* **client:** drop a late definition after the viewer is closed ([0fbd49a](https://github.com/codywilliamson/nittle/commit/0fbd49a85d54686998e797ee1a04f930ed522d08))
* **client:** follow definitions inside the read-only viewer ([07354e9](https://github.com/codywilliamson/nittle/commit/07354e9005108dc62620fb4d41462dc76fabaab4)), closes [#327](https://github.com/codywilliamson/nittle/issues/327)
* **cli:** kill all language servers in one batch on exit ([40ea5bc](https://github.com/codywilliamson/nittle/commit/40ea5bc87c72d231da127d4c1c2500ab76435e72)), closes [#328](https://github.com/codywilliamson/nittle/issues/328)
* **cli:** run teardown on ctrl+break and console close ([8f4d85f](https://github.com/codywilliamson/nittle/commit/8f4d85f7f383248ca03b97f2072ed6146485a8ed)), closes [#328](https://github.com/codywilliamson/nittle/issues/328)
* **deps:** raise vulnerable transitive overrides ([4e03c14](https://github.com/codywilliamson/nittle/commit/4e03c14b5c547834c31f81ea5adbd47416ce95ec)), closes [#332](https://github.com/codywilliamson/nittle/issues/332) [#334](https://github.com/codywilliamson/nittle/issues/334) [#335](https://github.com/codywilliamson/nittle/issues/335) [#336](https://github.com/codywilliamson/nittle/issues/336) [#341](https://github.com/codywilliamson/nittle/issues/341)
* **server:** dedupe workspace symbols after range conversion ([b88009d](https://github.com/codywilliamson/nittle/commit/b88009d52f03db8cde3eaa87c88b1512f371fa08))
* **server:** merge workspace symbols across all ready servers ([544751b](https://github.com/codywilliamson/nittle/commit/544751b24ef877d1d3c56332df4d29e05f2ad475)), closes [#326](https://github.com/codywilliamson/nittle/issues/326)


### Performance Improvements

* **server:** convert symbol ranges only for possible duplicates ([a3729a4](https://github.com/codywilliamson/nittle/commit/a3729a4353e6c95171f17575fb80e2226ff42e8c))

## [0.32.1](https://github.com/codywilliamson/nittle/compare/v0.32.0...v0.32.1) (2026-10-28)


### Bug Fixes

* **build:** date-based window for the diffle transition assets ([73bb24d](https://github.com/codywilliamson/nittle/commit/73bb24d8aebcb2960cb1eb8e58e8e5074e1f5a27))
* **build:** take smoke error names from product config ([b89b791](https://github.com/codywilliamson/nittle/commit/b89b791777b7d4b9660194b3bd17418085ca0500))
* **client:** anchor the section lookup to the real file list ([d3bc76a](https://github.com/codywilliamson/nittle/commit/d3bc76aa27a94349374a5546d9afe65b9e3a4de8))
* **client:** only count direct file sections as the current file ([bfe86b3](https://github.com/codywilliamson/nittle/commit/bfe86b3e1a9b5063b1e0b9be9fad489cd02b588d))
* recognise marketplaces registered at the old repo slug ([67dea2b](https://github.com/codywilliamson/nittle/commit/67dea2b539b59ca39d3cb95af37b48e026dd68a2))
* treat the old repo slug as ours instead of moving it ([3d8eedc](https://github.com/codywilliamson/nittle/commit/3d8eedcb17f90e554d28ce35f43d36ff40470b22))

## [0.32.0](https://github.com/codywilliamson/diffle/compare/v0.31.0...v0.32.0) (2026-10-20)


### Features

* **cli:** offer shell completions from the installers ([d77841f](https://github.com/codywilliamson/diffle/commit/d77841f4edc2a71b5e70f3b62946bf7fe339d4a4))


### Bug Fixes

* **cli:** harden the installer completions offer ([50a494a](https://github.com/codywilliamson/diffle/commit/50a494a77dcc0fb38e8bd1662f4c220ae4e60ff6))
* **cli:** keep rc modes and spare user-made fish completions ([25cd967](https://github.com/codywilliamson/diffle/commit/25cd967e2582e6b3af139ffa0c669258c1d2d46e))
* **cli:** probe via Process, keep rc tail bytes, skip commented lines ([2a5cd3c](https://github.com/codywilliamson/diffle/commit/2a5cd3cced346c8dab3cd166142e3b0a4fb84f81))

## [0.31.0](https://github.com/codywilliamson/diffle/compare/v0.30.0...v0.31.0) (2026-10-20)


### Features

* **build:** require powershell 7 in the windows installer ([1338547](https://github.com/codywilliamson/diffle/commit/13385473fe121ab76d3327a276d1895bc4130ada))
* **client:** comment keys e, dd, R, yy and { } on the focused comment ([8db3a6a](https://github.com/codywilliamson/diffle/commit/8db3a6a5809a1f03d1e3aef62f4dc8cff73f251a))
* **client:** gf, ctrl+p file picker, z folds and gv ([e5ac78d](https://github.com/codywilliamson/diffle/commit/e5ac78d0a611859d5d2f2381141f9021d64fe84e))
* **server:** store unsent comment drafts per review ([383b39f](https://github.com/codywilliamson/diffle/commit/383b39fe07a675c987d360ac3ad99a33ce68f016))
* **ui:** clear a comment's drafts when the comment is deleted ([4fd03a9](https://github.com/codywilliamson/diffle/commit/4fd03a96a1d4f3aa5bfbd629855c995734651e7b))
* **ui:** keep unsent comment drafts across close and reload ([a2ffdd4](https://github.com/codywilliamson/diffle/commit/a2ffdd499add94b1aa994b0c3315bc0c2d4697a2))
* **ui:** warn when the server is gone and recover on return ([87ac87b](https://github.com/codywilliamson/diffle/commit/87ac87bfdf3e43933eb271570fdcc31e1fca988d))


### Bug Fixes

* **build:** fail the installer with an error on powershell 5.1 ([4182141](https://github.com/codywilliamson/diffle/commit/4182141a4f41e7be11f4fd0e830b8813d17274ef))
* **build:** keep the installer from clobbering caller variables ([dec1d86](https://github.com/codywilliamson/diffle/commit/dec1d860e70241cc9a48ef8a004a09a99e3b6089))
* **client:** ctrl+click moves the cursor to the clicked row first ([5deb064](https://github.com/codywilliamson/diffle/commit/5deb064c2066f9d9f106bb7df528f07feaac5751))
* **client:** ctrl+click places the cursor on the clicked split pane ([78b7045](https://github.com/codywilliamson/diffle/commit/78b7045f04c380c66e253471ad043350932d72f7))
* **client:** drop held ctrl+p repeats, gf to deleted files uses old ([b59c6e2](https://github.com/codywilliamson/diffle/commit/b59c6e2b79f8c70eb16c234cec1549cffac05fc8))
* **client:** harden comment keys: repeat, undo, focus scope, edit race ([b489432](https://github.com/codywilliamson/diffle/commit/b48943277c75ac4b28c4c2e985a59e0b23059400))
* **client:** harden nav keys: print key, paths, folds, gv ([8a6991c](https://github.com/codywilliamson/diffle/commit/8a6991c5f8f9055044b3a2cda00044d6a4a13179))
* **client:** old-side definitions land on the old diff line ([5dedef6](https://github.com/codywilliamson/diffle/commit/5dedef6570b8db362c92884ecec56a63b0f2a91f))
* **client:** return focus to the diff after Enter in the search box ([d9c9101](https://github.com/codywilliamson/diffle/commit/d9c910114a86fc73a212b45f0072283fee14eaf5))
* **client:** scroll the active search match sideways into view ([e78d66f](https://github.com/codywilliamson/diffle/commit/e78d66f9ee55e28fabe631185caf2b0d310dda6a))
* **client:** sideways reveal only on search steps, clear of split gutter ([a4f0165](https://github.com/codywilliamson/diffle/commit/a4f01658e72870fce5797f74f9030d3d4d7a69e5))
* **cli:** show the --wait exit codes in the overview help ([0f70164](https://github.com/codywilliamson/diffle/commit/0f701649be04ad68d5f4841042f880701685ebf9))
* **deps:** bump source-map-js in demos to 1.2.2 ([54d05bd](https://github.com/codywilliamson/diffle/commit/54d05bd92ed336f63371537b059677e5da38d3aa))
* **server:** per-review draft files, atomic writes, batch endpoint ([9a5bbdd](https://github.com/codywilliamson/diffle/commit/9a5bbdd79caecac11e20d2f0474a47ca7ec14de4))
* **server:** raise bun idleTimeout above the lsp wait budget ([14939d5](https://github.com/codywilliamson/diffle/commit/14939d5f640138f1be1b9a1c5285f65f8de76427))
* **store:** abort timed-out requests and bound the resync ([5bf7111](https://github.com/codywilliamson/diffle/commit/5bf7111044a33945a9ca5acc5d5279e8f71f1c31))
* **store:** resync after failed writes, dedupe deletes, add timeouts ([9fb8205](https://github.com/codywilliamson/diffle/commit/9fb8205116dd75935455de924af32d15ece26877))
* **store:** serialize comment writes so quick deletes cannot race ([5b62138](https://github.com/codywilliamson/diffle/commit/5b621385285c18880b3f57a22bbb8795b350a27f))
* **ui:** re-check the server after a back/forward cache restore ([a89c47a](https://github.com/codywilliamson/diffle/commit/a89c47afe4e0278acd18229e670ef25f13e64a9a))
* **ui:** resilient drafts: retry, late load, range moves, unload flush ([b58f81f](https://github.com/codywilliamson/diffle/commit/b58f81fe03a5a018f2c9300602a753241189877e))
* **ui:** undo on the delete button, expand on e, scope yy to the file ([f34139c](https://github.com/codywilliamson/diffle/commit/f34139c8429acdeaa9a68a1f28680ed42fa76400))
* **ui:** verify review identity on recovery and guard all writes ([1853fff](https://github.com/codywilliamson/diffle/commit/1853fffc654b3554a6bb18c37de318377c4c4d68))

## [0.30.0](https://github.com/codywilliamson/diffle/compare/v0.29.0...v0.30.0) (2026-10-20)


### Features

* **build:** stage npm packages and render brew and scoop files ([894e7c1](https://github.com/codywilliamson/diffle/commit/894e7c1563de6ea23f14bf013a850ca5eb7c5236))
* **cli:** add lsp status command, set/unset and --lsp override ([1061fa5](https://github.com/codywilliamson/diffle/commit/1061fa544ad4ed260a403f52ca8d1e04cd3dee35))
* **cli:** detect npm installs and point update at npm i -g ([f3e1d92](https://github.com/codywilliamson/diffle/commit/f3e1d92a1a4ed652b76783d228bffbaf442d3edb))
* **client:** suggest a change in line comments and render it as a diff ([ebce154](https://github.com/codywilliamson/diffle/commit/ebce154af472edc477346ccbd2a3cbb1bf669bb9))
* **client:** typed lsp api adapters keeping the error envelope ([679b2cc](https://github.com/codywilliamson/diffle/commit/679b2ccaf0c64f839506c543fa840f343d59ab58))
* **compiler:** expand suggestion blocks in the prompt and get_review ([52fe7bc](https://github.com/codywilliamson/diffle/commit/52fe7bc14bb6b00e6ae998301f429afe29747808))
* **server:** add python, go, rust, vue and svelte language servers ([f8952d9](https://github.com/codywilliamson/diffle/commit/f8952d9e6c886354e7052753bc7657481a00edf2))
* **server:** serve non-checked-out revisions from detached worktrees ([ade30ee](https://github.com/codywilliamson/diffle/commit/ade30eed06c9a1e1936808ca8ac6ceb27e8d9e83)), closes [#186](https://github.com/codywilliamson/diffle/issues/186)
* **store:** code navigation state, hover, references and symbols ([a71ac00](https://github.com/codywilliamson/diffle/commit/a71ac00ce8b079ae6371c4e10eb937168de632bf))
* **store:** cross-file search state and cursor jump to a hit ([cc50a4a](https://github.com/codywilliamson/diffle/commit/cc50a4a4c3a202bc81dfe51026f3954b7528bee5))
* **ui:** g/ search panel across all changed files ([238a6f5](https://github.com/codywilliamson/diffle/commit/238a6f5193d8019abf5323286ed0da871088e624))
* **ui:** gd gy gh gA gs gS panels, hover card and read-only viewer ([e9fe0d1](https://github.com/codywilliamson/diffle/commit/e9fe0d12fc52359ebefa09a6f75937d795ac1696))


### Bug Fixes

* add the missing space in the tap-publish step if ([0c35435](https://github.com/codywilliamson/diffle/commit/0c3543514d2911effd368970b6cb649be570dfec))
* **build:** fail site probes on curl errors, keep loupe route ([b739e84](https://github.com/codywilliamson/diffle/commit/b739e84ec4f106e78d056f0606ec3034843c278b))
* **build:** mark brew formula urls nounzip for raw binaries ([7f95200](https://github.com/codywilliamson/diffle/commit/7f95200d920a80063cd96b5c3931e3fa2d5ac1a8))
* **build:** protect every source entrypoint from the cwd .env ([fa1a25d](https://github.com/codywilliamson/diffle/commit/fa1a25dd1efd6cf75e98e93783951e58c7439ee1))
* **build:** stop compiled binaries loading .env from the cwd ([2aee4e1](https://github.com/codywilliamson/diffle/commit/2aee4e1c33659a11c9e93641d85161db218a8d76))
* **build:** stop compiled binaries loading bunfig from the cwd ([8388781](https://github.com/codywilliamson/diffle/commit/838878107da7119e2e4db00e96eaefba0b26c27a))
* **cli:** check npm paths before brew and scoop heuristics ([c4ca38a](https://github.com/codywilliamson/diffle/commit/c4ca38a79632493f60e7f8002e50f8d51cabc3c2))
* **cli:** give pnpm and yarn their own update hints ([dba9b88](https://github.com/codywilliamson/diffle/commit/dba9b8838e791f88be715797d00e020b782474f1))
* **cli:** spawn the source-mode hook child without .env loading ([39672b4](https://github.com/codywilliamson/diffle/commit/39672b491bd0045b6ee4503cf5a29d20b2dbb5c8))
* **compiler:** harden suggestion fences, spans, deletes and specs ([008aa0e](https://github.com/codywilliamson/diffle/commit/008aa0ed26442ef29a805f2897d5799369705476))
* installers notice DIFFLE_* fallbacks ([704abe1](https://github.com/codywilliamson/diffle/commit/704abe1cff6dedd17f7d00be7adac56eadfbde4d))
* normalize user PATH entries in the installer and migration ([ea74cf9](https://github.com/codywilliamson/diffle/commit/ea74cf962af87d1f36d1bcefbd5f8169ef009457))
* park conflicting legacy review records so the old data dir can go ([e359957](https://github.com/codywilliamson/diffle/commit/e359957afc9d18affddceb66828d47649c9b077b))
* refuse to park through links and allow partial-delete retries ([0a2868b](https://github.com/codywilliamson/diffle/commit/0a2868bf12ec473e1dc86f0260ba9eb80538bc65))
* **server:** block stale worktrees, scope roots, link dependencies ([e9ef293](https://github.com/codywilliamson/diffle/commit/e9ef2938152f696800d3fe176ae71bfb3dc5f161))
* **server:** confine the venv exemption to the venv bin dir ([32bbd08](https://github.com/codywilliamson/diffle/commit/32bbd0863571b874420ab7cebe8d1fab9301b8bd))
* **server:** disable fsmonitor, write the cleanup note before creating ([e5972b0](https://github.com/codywilliamson/diffle/commit/e5972b040a6b7afb1e35120d36fcd9154128d599))
* **server:** launch venv overrides by their absolute real path ([8988f2e](https://github.com/codywilliamson/diffle/commit/8988f2e25b1b77eb85f1f384fd097e8a91233496))
* **server:** match recorded links to their worktree by real path ([b607355](https://github.com/codywilliamson/diffle/commit/b6073559ee8c18e4e35c96acd34d5239430bb1d4))
* **server:** start the regex search budget when the worker is up ([a77e597](https://github.com/codywilliamson/diffle/commit/a77e59746e3159b2ddb3e57740e2e6023bd183cf))
* **store:** a definition answer is inert once the reader moved ([b80e247](https://github.com/codywilliamson/diffle/commit/b80e247b4032ac76807da9654ca7d646769c70ff))
* **store:** superseding navigation aborts a pending definition ([aa29ab0](https://github.com/codywilliamson/diffle/commit/aa29ab041ebbcf51333f263a480b6d2865664a70))
* **store:** workspace symbol errors keep their hint ([875e456](https://github.com/codywilliamson/diffle/commit/875e45607dd9423dff7f1e5e6c181f524875a249))
* **tests:** compare worktree paths by their real long form ([9f43bbc](https://github.com/codywilliamson/diffle/commit/9f43bbc78d107bcf2d4f966aa55fd4a32cc39176))
* **ui:** always open a hit's file, one handler per result row ([790a54d](https://github.com/codywilliamson/diffle/commit/790a54ddf557bc726b91dee9506c96e28891c23b))
* **ui:** Esc closes code panels before ending visual mode ([db7c1fd](https://github.com/codywilliamson/diffle/commit/db7c1fdd710dcf3fcc7747d272368728c312dafd))
* **ui:** open hits across single-file view, park pure renames ([f25e91c](https://github.com/codywilliamson/diffle/commit/f25e91c3a7b18224c21dcc246bc3ea786b7d64ec))
* **ui:** silence the row click a11y warning ([b301e56](https://github.com/codywilliamson/diffle/commit/b301e5633a6f17f793c14376e73dba19a001684d))

## [0.29.0](https://github.com/codywilliamson/diffle/compare/v0.28.1...v0.29.0) (2026-10-19)


### Features

* **build:** install.ps1 installs nittle and cleans up diffle ([72a82fc](https://github.com/codywilliamson/diffle/commit/72a82fc32b24b0cc96137f78cbc3029cf62da35d))
* **build:** install.sh installs nittle and cleans up diffle ([0eb4258](https://github.com/codywilliamson/diffle/commit/0eb4258261ec46dfcb690ec0b7ec1621cb1a5d45))
* **cli:** add --no-lsp ([b1ef445](https://github.com/codywilliamson/diffle/commit/b1ef445c79806963ed495da1774302797d88ff35))
* **cli:** add --wait to block until review feedback ([1a53b52](https://github.com/codywilliamson/diffle/commit/1a53b529da7fff80e02401d90b74f3e624c2bd4a))
* **cli:** add completion command for bash, zsh, fish and powershell ([9b853d4](https://github.com/codywilliamson/diffle/commit/9b853d44bf8ac1a89a2a0a33709fa5f5f1646285))
* **cli:** add legacy migration runner and switch version output ([95d1c2c](https://github.com/codywilliamson/diffle/commit/95d1c2cbf237deb771ff5c1982fba994d6a64ceb))
* **cli:** add show [rev] to review a single commit ([46bf6c8](https://github.com/codywilliamson/diffle/commit/46bf6c875e0715e7f721f493aafa3b4dedaffe4d))
* **client:** add the keymap table and count/chord parser ([686e7ed](https://github.com/codywilliamson/diffle/commit/686e7ed29e98b2368d7bfd41e6367458582b6500))
* **client:** comment on a line, a visual range or a file by key ([0781264](https://github.com/codywilliamson/diffle/commit/0781264150315fa965b3704c37936595441d52ea))
* **client:** drive review from the keymap and move j/k to lines ([58d80da](https://github.com/codywilliamson/diffle/commit/58d80dadfadf94e1a8d733f09e18de7434ed77d6))
* **client:** move diffle-* pref keys to nittle-* ([651edf2](https://github.com/codywilliamson/diffle/commit/651edf2dc70ef57a1687d684b1c5cd6ed12953f6))
* **client:** pure in-file match finder with smartcase ([e6b6d51](https://github.com/codywilliamson/diffle/commit/e6b6d519dab7f3791c18b6c34b8aaf2f12b1beeb))
* **cli:** migrate ~/.diffle and ~/.loupe into ~/.nittle on first run ([76c2c0b](https://github.com/codywilliamson/diffle/commit/76c2c0b16f4d82005f957f0518a797fec80187d8))
* **cli:** migrate diffle and loupe review plugins to nittle ([b3a2d71](https://github.com/codywilliamson/diffle/commit/b3a2d71edf6f784a85649224ed7f29bfeb95f457))
* **cli:** migrate the diffle install dir and PATH to nittle ([810e196](https://github.com/codywilliamson/diffle/commit/810e1967e86414c313d46c00d1ab135ebaa37c2d))
* **cli:** one-time DIFFLE_ env rename notice; document NITTLE_ vars ([079f41a](https://github.com/codywilliamson/diffle/commit/079f41a99ea20c21648c51c44bb9a2ace11b5a64))
* **cli:** remember an unfinished install migration for the retry ([2aed9fd](https://github.com/codywilliamson/diffle/commit/2aed9fdfd2ca73c46453d33d61aeefbc4d752862))
* **cli:** switch product identity to nittle ([63055ac](https://github.com/codywilliamson/diffle/commit/63055ac9c0378bbfb8f52a1ff67592cfcd38b1c5))
* **cli:** update from a diffle-named binary lands on the nittle layout ([7e8ed3e](https://github.com/codywilliamson/diffle/commit/7e8ed3e46741beb91aafc2a42282851e288eaebc))
* **server:** add GET /api/search across changed files ([bf2c2b7](https://github.com/codywilliamson/diffle/commit/bf2c2b7265831046512a07afed94c3770f1fab49))
* **server:** add lsp bridge, pool and typescript/c# registry ([08e187a](https://github.com/codywilliamson/diffle/commit/08e187abb1ad07265b04ee3a1fcb200216027cc5))
* **server:** add lsp framing, json-rpc and position conversion ([115e107](https://github.com/codywilliamson/diffle/commit/115e1074e6daa586790a5ed6654226c1847d3d13))
* **server:** lsp definition, hover, references and symbols routes ([bf4f808](https://github.com/codywilliamson/diffle/commit/bf4f8088f23c748d66016a64a50a9593500f2355))
* **server:** lsp resync, project-load wait and result normalizers ([a323ca9](https://github.com/codywilliamson/diffle/commit/a323ca9aed070ac3af55502df7301f6daa492fd5))
* **server:** run regex search in a killable worker ([b3b726d](https://github.com/codywilliamson/diffle/commit/b3b726dee97dc41e3234a62b65bdac1826612ca9))
* **server:** serve lsp status and stop servers with the viewer ([759a7c2](https://github.com/codywilliamson/diffle/commit/759a7c2662f6c2a85b63f6eeead08d95438b5e01))
* **store:** add the line cursor, step functions and jump history ([48f29b5](https://github.com/codywilliamson/diffle/commit/48f29b542cf9ca3770eb820559cac7f71f305bc1))
* **types:** lsp navigation request and response shapes ([2266a9f](https://github.com/codywilliamson/diffle/commit/2266a9f35fddda818354715e12dcbe28edb20ffb))
* **ui:** add a commit header above the files for show ([212d884](https://github.com/codywilliamson/diffle/commit/212d884bb75c9e4ed65da7b51733265f76db9544))
* **ui:** add whats new entry for the nittle rename ([09c7fef](https://github.com/codywilliamson/diffle/commit/09c7fef0a8c0d88e2ae17d82e79a3aa2850f396f))
* **ui:** derive the page title from the product identity ([2fd74af](https://github.com/codywilliamson/diffle/commit/2fd74af1358990586dd93778e1d988c823a536c5))
* **ui:** mark the cursor row current and announce moves politely ([0e2608a](https://github.com/codywilliamson/diffle/commit/0e2608a9dba8fc12fbd16703c3c315caba546013))
* **ui:** rename client title and theme to nittle ([9c4d658](https://github.com/codywilliamson/diffle/commit/9c4d658b8d2a216fe0d98985c28280e244c93b77))
* **ui:** render the cursor row and keep it in view ([bdaec88](https://github.com/codywilliamson/diffle/commit/bdaec884b11423d091fa7dc8d3395e92e9181d15))
* **ui:** search the current file with / and step with n and N ([3738189](https://github.com/codywilliamson/diffle/commit/37381894bf9bccf6b6dc7cb5b6f9e20b2e9a22f6))


### Bug Fixes

* **build:** count published releases for the transition window ([e4f7910](https://github.com/codywilliamson/diffle/commit/e4f79101c78fc044341d15d329d7eb81774fce3c))
* **build:** install.ps1 finds custom diffle dirs, tests run a real exe ([9f06994](https://github.com/codywilliamson/diffle/commit/9f06994587fb8233fce8580dcf759aa29ba8ca07))
* **build:** install.sh finds custom-dir diffle installs ([2e9bd1d](https://github.com/codywilliamson/diffle/commit/2e9bd1df410c45714ccea6f8a6fb1c28dae67727))
* **build:** match the 127.0.0.1 review url in demos ([f1bfca5](https://github.com/codywilliamson/diffle/commit/f1bfca53ad4f586fac09fed4655b7b7c4eb6c843))
* **build:** run the e2e container as the caller on linux and macos ([69c0941](https://github.com/codywilliamson/diffle/commit/69c0941684b1e5509c29000e165f2571ab103ac1))
* **build:** set git safe.directory after creating the container home ([9e1c94f](https://github.com/codywilliamson/diffle/commit/9e1c94f24fe1f971447445f0690234d483a8e09e))
* **cli:** accept --version and --license after any command ([2a9d6fe](https://github.com/codywilliamson/diffle/commit/2a9d6fe5d6154dbebdad2a33d01007ad81f2d18d))
* **cli:** base scorecard churn for show on the commit's parent ([051e66a](https://github.com/codywilliamson/diffle/commit/051e66adab0630c1e4f792c730b03990294aa43c))
* **cli:** cleanup deletes only installer staging and retired files ([60f38c1](https://github.com/codywilliamson/diffle/commit/60f38c17010129785fa1b60279cbae6a80933d30))
* **cli:** compare real paths, keep diffle until nittle is on PATH ([d2e3cfd](https://github.com/codywilliamson/diffle/commit/d2e3cfdd8a2abdc20636167bc5820e098f6be6a4))
* **cli:** complete comma lists and mid-line words in completions ([bf9b876](https://github.com/codywilliamson/diffle/commit/bf9b876872febcff29f586fb7f05ece783d27681))
* **cli:** document that --wait --json prints every outcome ([dbbbfe9](https://github.com/codywilliamson/diffle/commit/dbbbfe9ba960badf00ce897e3921360abae046af))
* **cli:** end --wait when a tab came and went before waiting began ([591cad7](https://github.com/codywilliamson/diffle/commit/591cad7684af704c902733bd71d26f8dd6bd0c34))
* **cli:** enforce flag applicability from one table ([5328ea6](https://github.com/codywilliamson/diffle/commit/5328ea606b9eba318611639e5e2ebed159b7d814))
* **client:** capture Esc for pending counts, page by rendered pixels ([13ad978](https://github.com/codywilliamson/diffle/commit/13ad978c6e9f2861af2174dea103895357bba937))
* **client:** keep the legacy pref key until the new one reads back ([bdd58a5](https://github.com/codywilliamson/diffle/commit/bdd58a5bc878753e4e1c36f9ca340f13ea804db0))
* **client:** keep visual ranges in their file, order Esc by layer ([1185618](https://github.com/codywilliamson/diffle/commit/11856189503a41413ee10f4f56a67fc6ac635bc6))
* **client:** pause comment keys behind dialogs, pin range side on Ctrl+o ([0b9da11](https://github.com/codywilliamson/diffle/commit/0b9da11d8f7411efeeac91bac580d696cd2ff089))
* **client:** peel one Esc layer per press, expire only g, accept AltGr ([d2a6ba1](https://github.com/codywilliamson/diffle/commit/d2a6ba1a724b6d67994f70547cec6df1f944adc4))
* **client:** reopen the presence stream after a bfcache restore ([fe62730](https://github.com/codywilliamson/diffle/commit/fe627306e5de9810fb31c8476534aa9c519fa3be))
* **cli:** escape backslashes in zsh and shell quoting helpers ([850c7f0](https://github.com/codywilliamson/diffle/commit/850c7f00cfcb9a949807a6340924452d2b7c97c7))
* **cli:** exit 4 when a waiting session is stopped from outside ([96fea43](https://github.com/codywilliamson/diffle/commit/96fea43b9dfe7524971f0fc5f2713e8d6048e00a))
* **cli:** find the diffle install from the executable, install first ([ae6e3a5](https://github.com/codywilliamson/diffle/commit/ae6e3a590bf9311403e5ccc74a119ffa7ccce57b))
* **cli:** guard data dir move against aliases, live writers, races, bin ([9fee392](https://github.com/codywilliamson/diffle/commit/9fee392d49d059485dda083353c9d3ccd1219626))
* **cli:** harden completion refs and match the parser per scope ([ebc62f7](https://github.com/codywilliamson/diffle/commit/ebc62f75b3ccc1f4cd3069131fd43a50e0edeaab))
* **cli:** harden data move against links, lock races and ps failures ([89498f4](https://github.com/codywilliamson/diffle/commit/89498f4707b2504d20d0edde8d4786cc04ed97bd))
* **cli:** keep diffle until configs, binary and destination check out ([56037f3](https://github.com/codywilliamson/diffle/commit/56037f392edea76ddf3b804eeeab04ddedd9db89))
* **cli:** keep the old installer's rc backups under the nittle name ([0e6fb88](https://github.com/codywilliamson/diffle/commit/0e6fb883dcb58df84770208bf73a3474cb74e88d))
* **cli:** lex toml strings and make plugin swaps install-first ([1118dea](https://github.com/codywilliamson/diffle/commit/1118dea55ef7f22ad58cbfdab822d6075cd93872))
* **cli:** match rc PATH blocks by filesystem equivalence ([1a231bf](https://github.com/codywilliamson/diffle/commit/1a231bf55d835aeb9333b8824972f198879e8558))
* **cli:** persistent-only PATH check, stale entry sweep, split module ([07746a5](https://github.com/codywilliamson/diffle/commit/07746a5bfb21d6bb32cccc6681650de0e92c4c1d))
* **cli:** read commit structure apart from free-text metadata ([feb3a72](https://github.com/codywilliamson/diffle/commit/feb3a729d411e06a5617cf5fe358d3403e32aea8))
* **cli:** refuse a shallow clone's boundary commit in show ([0e3d7f9](https://github.com/codywilliamson/diffle/commit/0e3d7f983bdb7789c734a26fc20d0835a050b6ae))
* **cli:** reject option-shaped and multi-rev specs in show ([667fe52](https://github.com/codywilliamson/diffle/commit/667fe52cc7165fed1f21cd65f5d7214b10d2b522))
* **cli:** run legacy migrations only from a compiled binary ([4701749](https://github.com/codywilliamson/diffle/commit/47017493ceb135ef902fd30f91ba032feab22c9a))
* **cli:** skip flag values when counting positionals in completion ([ffeb3d3](https://github.com/codywilliamson/diffle/commit/ffeb3d3fac649c9804c6684dcef70b763ac8c7b7))
* **server:** bind to loopback and validate the host authority ([c140d1c](https://github.com/codywilliamson/diffle/commit/c140d1c89335b0eef2da079b90ec32be2c563bbe))
* **server:** bound search input and cap concurrent regex workers ([9bf808b](https://github.com/codywilliamson/diffle/commit/9bf808bb3112081a5efb1d72202d677afecd0b52))
* **server:** contain rejected lsp notification handlers ([af528b5](https://github.com/codywilliamson/diffle/commit/af528b59fa65c00919170d1284b45042496f0ae2))
* **server:** guard lsp status with origin and host checks ([f90d320](https://github.com/codywilliamson/diffle/commit/f90d32091b61a1a7aca2b68aa04823177592550d))
* **server:** lsp diff-refresh staleness and byte-bounded text cache ([5cfff97](https://github.com/codywilliamson/diffle/commit/5cfff97074e768f76192784182cbfb60e06534f5))
* **server:** never run a language server from the repository ([d30c2f6](https://github.com/codywilliamson/diffle/commit/d30c2f687c285fbb6825681e1e84616bb45e3db6))
* **server:** reap the whole lsp process group, bounded ([0cf00fc](https://github.com/codywilliamson/diffle/commit/0cf00fc95043b1d3802829ddb0f99694763cd657))
* **server:** refuse non-loopback hosts on every route ([81f732f](https://github.com/codywilliamson/diffle/commit/81f732f13a848af0957b40e082820d903137954e))
* **server:** require a loopback host on /api/search ([4113569](https://github.com/codywilliamson/diffle/commit/4113569eb89ad32b45357bb7e2f1913c35f426c5))
* **server:** run the system taskkill by absolute path ([4f1b088](https://github.com/codywilliamson/diffle/commit/4f1b0887f2b81ea3c77de17df195d813d965eaf0))
* **server:** send only search targets to the regex worker ([9d688bb](https://github.com/codywilliamson/diffle/commit/9d688bbbd89854a2a75df1f9900264281c2c2596))
* **server:** serialize lsp sync, retry stale answers ([645cbba](https://github.com/codywilliamson/diffle/commit/645cbba4499c5bf649d9e948ad0451cc31e63787))
* **server:** spawn language servers in a neutral cwd ([ecaf925](https://github.com/codywilliamson/diffle/commit/ecaf925e22051c125e8c1071dcc749f18b4110ca))
* **server:** symbol search 502 on total failure, exclusive range ends ([16c905f](https://github.com/codywilliamson/diffle/commit/16c905f590dd0469240c9d6efe15e87f5ff69611))
* **store:** cache stops, keep jump side, reveal on refresh, fix G ([ddee657](https://github.com/codywilliamson/diffle/commit/ddee657ec9b05cc2bdefeeb70373d7798d387e48))
* **ui:** drop literal backticks from the rename note ([f95c9ae](https://github.com/codywilliamson/diffle/commit/f95c9ae1220410b66123d8d6030d7c4c8f63ceb0))
* **ui:** rerun the interdiff search guard and warn on cut occurrences ([f9680c1](https://github.com/codywilliamson/diffle/commit/f9680c1ff5eaf8d5ad68f78c65bf47d4e40f357d))
* **ui:** search row, interdiff opt-out, and truncation notes ([ccdca1f](https://github.com/codywilliamson/diffle/commit/ccdca1f42d43afb943bdd2242ab7e4d8c22d4859))


### Reverts

* defer configuration docs to the release pr ([5c3cdbf](https://github.com/codywilliamson/diffle/commit/5c3cdbfe510117f28ad4ad65786581043750b70f))

## [0.28.1](https://github.com/codywilliamson/diffle/compare/v0.28.0...v0.28.1) (2026-10-16)


### Bug Fixes

* **deps:** bump vulnerable docs site dependencies ([6053415](https://github.com/codywilliamson/diffle/commit/605341559ace735b2f5fd803302222d6ca99a080))
* **deps:** bump vulnerable root dependencies ([2c90d2c](https://github.com/codywilliamson/diffle/commit/2c90d2c19807d1a55415163b3443560779ff5237))
* **deps:** override tmp to 0.2.7 for mcpb cli ([98707e2](https://github.com/codywilliamson/diffle/commit/98707e23370d7685394e4a597c44925a0f271b11))

## [0.28.0](https://github.com/codywilliamson/diffle/compare/v0.27.0...v0.28.0) (2026-10-09)


### Features

* **server:** add a get_scorecard mcp tool ([ac3211c](https://github.com/codywilliamson/diffle/commit/ac3211cbd21fd4c7f875270d2db460c718981031))
* **server:** add c#, typescript and generic language adapters ([16c675f](https://github.com/codywilliamson/diffle/commit/16c675f95c9d9c590e8e1551f8839d2dc7306dda))
* **server:** detect noise, whitespace-only hunks and moved code ([000ab3d](https://github.com/codywilliamson/diffle/commit/000ab3d1203ecaee322702b8dd1fb975dc122120))
* **server:** record review rounds for a since-last-review interdiff ([725d356](https://github.com/codywilliamson/diffle/commit/725d356bf8441591ce4290c556adeab148c9904b))
* **server:** serve a deterministic review scorecard ([96409b8](https://github.com/codywilliamson/diffle/commit/96409b80b35a5be20cfe896d68bf9da7ec12312a))
* **ui:** add the scorecard panel and a review order sidebar ([996bc5c](https://github.com/codywilliamson/diffle/commit/996bc5cb55196533d31c17bd2c9343e4b744eec9))
* **ui:** mark noise, moved code and changes since last review ([3cd2710](https://github.com/codywilliamson/diffle/commit/3cd2710380df2331000807259f3cee6e2161754d))


### Bug Fixes

* **server:** count rename churn under the old path ([8fc9b12](https://github.com/codywilliamson/diffle/commit/8fc9b12b34ac78a7ef9e76929ef97021c8bf3c80))
* **server:** keep edited lines of a moved block as effective ([1a72175](https://github.com/codywilliamson/diffle/commit/1a721752f4ce21c71e2d599c494545339fc0870a))
* **server:** key csharp delegates on their full signature ([17852b5](https://github.com/codywilliamson/diffle/commit/17852b513063823650388c3114efe1c0bf23a6b0))
* **server:** key default function and class exports on signature ([89365f9](https://github.com/codywilliamson/diffle/commit/89365f95cfb1f5d044e61ceaed965d072ca21735))
* **server:** key exported functions on signature, not body ([5dde772](https://github.com/codywilliamson/diffle/commit/5dde772f79d9aa47c50c279fd123a58cb05ae89b))
* **server:** pair a test with its closest same-named source ([95983c8](https://github.com/codywilliamson/diffle/commit/95983c88f77dc8a4d787df78a5e2402010ad9ad3))
* **server:** parse nuget version attributes in any order and child form ([e16fc99](https://github.com/codywilliamson/diffle/commit/e16fc992c5d19d268af451f2bee1672ee719e146))
* **server:** read csproj references from the reviewed snapshot ([6cb29a5](https://github.com/codywilliamson/diffle/commit/6cb29a5027300fced879602ebcc38072b8bac0a2))
* **server:** read linguist attrs from the reviewed side ([043c6ee](https://github.com/codywilliamson/diffle/commit/043c6ee8af9f41e1ce24ba438a9d33fa8c37f95b))
* **server:** resolve scorecard groups from the reviewed snapshot ([0fef17b](https://github.com/codywilliamson/diffle/commit/0fef17bc2f6ce37541b417cd9b07f66b65bca4cd))
* **server:** state and test the root package.json grouping rule ([0b43740](https://github.com/codywilliamson/diffle/commit/0b437409119e0caf00adf99219584b89eb8e111d))

## [0.27.0](https://github.com/codywilliamson/diffle/compare/v0.26.0...v0.27.0) (2026-10-04)


### Features

* **ui:** add an expandable review view with a markdown agent update ([5d5ae95](https://github.com/codywilliamson/diffle/commit/5d5ae95c14867f83538126417c771d00e48f0835))
* **ui:** render comments and replies as markdown ([aed9b3d](https://github.com/codywilliamson/diffle/commit/aed9b3d840c2b5343a254a220a92b4375e94528a))


### Bug Fixes

* **tests:** keep e2e and demo review data out of the real data dir ([25c691a](https://github.com/codywilliamson/diffle/commit/25c691a1e17a7090d80906c664974c75f2e237e7))
* **ui:** restore list markers in rendered markdown ([372f592](https://github.com/codywilliamson/diffle/commit/372f592cf7099a1c84cb270c877f4384ad9937d1))

## [0.26.0](https://github.com/codywilliamson/diffle/compare/v0.25.1...v0.26.0) (2026-10-04)


### Features

* **ui:** let the reviewer summary box resize vertically ([67e1934](https://github.com/codywilliamson/diffle/commit/67e193440ab16d611293088532444882ca8a3f3a)), closes [#131](https://github.com/codywilliamson/diffle/issues/131)


### Bug Fixes

* **client:** find file sections by exact path, not sanitized anchor ([56588c7](https://github.com/codywilliamson/diffle/commit/56588c7a80904776aaff61bbf3ffa0e0c7e0ded4))
* **client:** step j/k from the scrolled-to file in all-files view ([7b444aa](https://github.com/codywilliamson/diffle/commit/7b444aa4f5cc1071b9924032dfdd6395ebc59719)), closes [#128](https://github.com/codywilliamson/diffle/issues/128)
* **client:** trust any fresh selection while the pane smooth-scrolls ([0e75538](https://github.com/codywilliamson/diffle/commit/0e75538390a0ac6bc94090d90e467660774461b7))

## [0.25.1](https://github.com/codywilliamson/diffle/compare/v0.25.0...v0.25.1) (2026-09-30)


### Bug Fixes

* **ui:** contain hidden viewed controls in the file scroller ([addcfcc](https://github.com/codywilliamson/diffle/commit/addcfcc56d8427b0990c0e3ed5a6a3d6bc19f646))
* **ui:** restore chosen split widths when constraints relax ([09b40b7](https://github.com/codywilliamson/diffle/commit/09b40b77cdf6c5fc08840cb7fe03296842a09d2e))
* **ui:** restore independent resizable split panes ([c955964](https://github.com/codywilliamson/diffle/commit/c955964216d8c80082dcc44bd26a2b70838dd639))
* **ui:** reveal corresponding split rows together ([744f9ef](https://github.com/codywilliamson/diffle/commit/744f9efc7019058b0c32d720ac2a4bef6ceadac2))

## [0.25.0](https://github.com/codywilliamson/diffle/compare/v0.24.0...v0.25.0) (2026-09-29)


### Features

* **cli:** add per-command help ([663589d](https://github.com/codywilliamson/diffle/commit/663589d14dda4e65e17e8ddeceaf7ca441233c73)), closes [#114](https://github.com/codywilliamson/diffle/issues/114)
* **cli:** list next steps after update ([171fbc0](https://github.com/codywilliamson/diffle/commit/171fbc0990ff378ab122a879f284d272d93276ef)), closes [#114](https://github.com/codywilliamson/diffle/issues/114)


### Bug Fixes

* **build:** remove retired binaries on uninstall ([1965266](https://github.com/codywilliamson/diffle/commit/196526642e997039438f4a4fd5cf730f1a6ebfba)), closes [#113](https://github.com/codywilliamson/diffle/issues/113)
* **build:** retire a running exe aside instead of refusing to install ([aa02374](https://github.com/codywilliamson/diffle/commit/aa02374b7e016126ecc99b2b4d221ed97d636f89)), closes [#113](https://github.com/codywilliamson/diffle/issues/113)
* **build:** retire to a fresh name when the old copy is locked ([7b19d9d](https://github.com/codywilliamson/diffle/commit/7b19d9d142d2fc72a85dcab0d4432668eae28cea)), closes [#113](https://github.com/codywilliamson/diffle/issues/113)
* **cli:** point review help at durable review records ([031fc02](https://github.com/codywilliamson/diffle/commit/031fc02deea286e97b7000aad459ba8c87621971)), closes [#114](https://github.com/codywilliamson/diffle/issues/114)
* **cli:** tolerate a locked retired binary on update ([34a1ce7](https://github.com/codywilliamson/diffle/commit/34a1ce7cbfdfc0c0b98c38840d5a700ab06edd9d)), closes [#113](https://github.com/codywilliamson/diffle/issues/113)
* **ui:** build what's new and help labels from the product name ([27e51c4](https://github.com/codywilliamson/diffle/commit/27e51c47a3ffd30f1620f2db5a2ea7eea41bc1cf)), closes [#114](https://github.com/codywilliamson/diffle/issues/114)

## [0.24.0](https://github.com/codywilliamson/diffle/compare/v0.23.0...v0.24.0) (2026-09-29)


### Features

* **build:** offer agent setup at the end of install ([fd337da](https://github.com/codywilliamson/diffle/commit/fd337da1db29aa132e310b0bf9ac8e52e958e1f5))
* **cli:** add dependency-free multi-select prompt ([31f201a](https://github.com/codywilliamson/diffle/commit/31f201a9800d7cee70c8e7c34a85cac1848eac3e))
* **cli:** add diffle setup to wire diffle into coding agents ([3fe4463](https://github.com/codywilliamson/diffle/commit/3fe44631830d9d2c06dfc48db7c9e05883fe02ab))
* **cli:** detect coding agents and merge mcp config entries ([dbaae21](https://github.com/codywilliamson/diffle/commit/dbaae210a52858716d96a4bd36668d0e3489474b))


### Bug Fixes

* **build:** skip the setup offer when installer output is redirected ([7ecbad8](https://github.com/codywilliamson/diffle/commit/7ecbad8498fa444b8a2d6b45771930d759946b30))
* **build:** stop uninstalling when agent teardown is cancelled ([c0c69c0](https://github.com/codywilliamson/diffle/commit/c0c69c026188ba1880f4201d218ba7ea25f2bf3f))
* **build:** unregister agents before the uninstaller deletes the binary ([d74f5ec](https://github.com/codywilliamson/diffle/commit/d74f5ec4bc5728c2dffcb48d6f237186664278ee))
* **cli:** check claude settings.json for the diffle marketplace ([31d5434](https://github.com/codywilliamson/diffle/commit/31d5434bdf87c4537fffb43bc9c7aaec78c5ab29))
* **cli:** count unreadable agent configs as registered on teardown ([8a176e0](https://github.com/codywilliamson/diffle/commit/8a176e0726e530b7efd078635b6a1822e2b95f4f))
* **cli:** exit non-zero on an empty setup --remove selection ([43df6a4](https://github.com/codywilliamson/diffle/commit/43df6a4bf5398e9c97e56b158535d0ec4bd762a5))
* **cli:** exit non-zero when setup --remove leaves a plugin behind ([6b1588c](https://github.com/codywilliamson/diffle/commit/6b1588c4c344714dae61539234055ebcae92d3e7))
* **cli:** exit non-zero when setup is cancelled ([8736370](https://github.com/codywilliamson/diffle/commit/8736370d87206450adf41e04a13815a4375ddcff))
* **cli:** fail teardown when a config still has an entry it can't edit ([44d0fe3](https://github.com/codywilliamson/diffle/commit/44d0fe35db5e9de956fb2b8efcef764aa270b4d8))
* **cli:** fail teardown when the marketplace is still registered ([ed2c10f](https://github.com/codywilliamson/diffle/commit/ed2c10fe86a30d6774e3f4618881cb1e93c453bf))
* **cli:** keep config symlinks and file modes on atomic rewrite ([7ab0ef4](https://github.com/codywilliamson/diffle/commit/7ab0ef498e99893661b02891d4d70d330fdcebd5))
* **cli:** keep dangling config symlinks when writing ([1a92e4d](https://github.com/codywilliamson/diffle/commit/1a92e4d3c02e8cdce475e511c83adf9da555f83d))
* **cli:** let setup --remove finish a half-done plugin teardown ([b184b18](https://github.com/codywilliamson/diffle/commit/b184b183d280a5b371c3865b18066f18cea1c6b0))
* **cli:** match the marketplace source repo exactly ([470a0a6](https://github.com/codywilliamson/diffle/commit/470a0a62993fa0549ad5f67feafb9c08aa98d953))
* **cli:** only prompt in setup when stdout is a terminal too ([9428ad6](https://github.com/codywilliamson/diffle/commit/9428ad6b874c6f6f57b4d909989aa9ea37afb42a))
* **cli:** only reuse an existing marketplace that points at our repo ([ae3eb2d](https://github.com/codywilliamson/diffle/commit/ae3eb2ddf2b84d5ea15d29d29d95fcfa5d6879b1))
* **cli:** pre-check wired-up agents on setup --remove ([1423486](https://github.com/codywilliamson/diffle/commit/1423486c23069a5ce33e08540e6f7895376d62b4))
* **cli:** remove the plugin marketplace on setup --remove ([f8c89f3](https://github.com/codywilliamson/diffle/commit/f8c89f35f0998c1456aa0d19d2f10972e1509a5a))
* **cli:** replace agent config files atomically ([cdab77c](https://github.com/codywilliamson/diffle/commit/cdab77cc70c6e9fc310876aed845262484e4f967))
* **cli:** report mcp config i/o errors per agent instead of aborting ([dffc9a5](https://github.com/codywilliamson/diffle/commit/dffc9a5034004c9cc44aaf9924b18d782f8293c2))
* **cli:** report plugin cli spawn errors as failed steps ([8fd18c7](https://github.com/codywilliamson/diffle/commit/8fd18c771b846c8cefaad871a7765c9b42f7e8dd))
* **cli:** see our marketplace in any source during teardown ([9cb3fa9](https://github.com/codywilliamson/diffle/commit/9cb3fa9e925c56eb9d5269f5ae45ec5799288ba2))
* **cli:** write the installed binary path into agent mcp configs ([171a389](https://github.com/codywilliamson/diffle/commit/171a3899e89fd06c5969c4624677d01aad9f8d82))

## [0.23.0](https://github.com/codywilliamson/diffle/compare/v0.22.3...v0.23.0) (2026-09-29)


### Features

* **ui:** animate diff and comment counts with numberflow ([17f0487](https://github.com/codywilliamson/diffle/commit/17f0487a99b6ccd06df9fa304a58f94ad675eea7))
* **ui:** morph tree row into its diff header in single-file view ([2909b7c](https://github.com/codywilliamson/diffle/commit/2909b7c3770015bcebd376d1e052a76f432fa14e))
* **ui:** stagger diff rows in on file mount ([97fba81](https://github.com/codywilliamson/diffle/commit/97fba81ecef6eae8d62d4e29dee3fc9c65f80962))


### Bug Fixes

* **ui:** let the review trigger close its own popover ([720b9e0](https://github.com/codywilliamson/diffle/commit/720b9e0d35978a7f792b76f2f0a8f7cecc709743))

## [0.22.3](https://github.com/codywilliamson/diffle/compare/v0.22.2...v0.22.3) (2026-09-27)


### Bug Fixes

* **deps:** dedupe zod so the mcp sdk shares the root copy ([611c605](https://github.com/codywilliamson/diffle/commit/611c605c10f6e4c75b23606d4c36d6f834ab7751))
* **ui:** keep word-diff highlight text readable in dark mode ([24349b0](https://github.com/codywilliamson/diffle/commit/24349b0f38b2def2a0b8364005b7fc6d4ae76502)), closes [#95](https://github.com/codywilliamson/diffle/issues/95)
* **ui:** order all-files diffs and j/k by the sidebar tree ([fa7ef18](https://github.com/codywilliamson/diffle/commit/fa7ef1889695ce080ff8aca7cd2a15c3afcfcb16)), closes [#94](https://github.com/codywilliamson/diffle/issues/94)

## [0.22.2](https://github.com/codywilliamson/diffle/compare/v0.22.1...v0.22.2) (2026-09-26)


### Bug Fixes

* **deps:** bump transitive qs to 6.16.0 for medium cves ([6d1f827](https://github.com/codywilliamson/diffle/commit/6d1f8273f5438ab760b2354bf5769b8e53eeec19))

## [0.22.1](https://github.com/codywilliamson/diffle/compare/v0.22.0...v0.22.1) (2026-09-23)


### Bug Fixes

* **build:** name installer download errors and auth the release lookup ([1a161b1](https://github.com/codywilliamson/diffle/commit/1a161b104d356cc96c1e3eabe10286eeef17badf)), closes [#80](https://github.com/codywilliamson/diffle/issues/80)

## [0.22.0](https://github.com/codywilliamson/diffle/compare/v0.21.0...v0.22.0) (2026-09-23)


### Features

* **client:** highlight diffs with shiki and hunk context ([1de5c20](https://github.com/codywilliamson/diffle/commit/1de5c2093dc9d1d208b39f3678fc8c37ae64924e)), closes [#23](https://github.com/codywilliamson/diffle/issues/23)


### Bug Fixes

* **client:** decide on file context before fetching it ([9a9e8dd](https://github.com/codywilliamson/diffle/commit/9a9e8dd30b9c65fbbe8a6868cc470f10d1ca98a6))

## [0.21.0](https://github.com/codywilliamson/diffle/compare/v0.20.2...v0.21.0) (2026-09-23)


### Features

* **ui:** add hunk favicon and touch icon ([1b49421](https://github.com/codywilliamson/diffle/commit/1b494215a76b0a037cfdc1572b5a74de144e45b4))
* **ui:** show the hunk mark in the top bar and loading state ([43d03ac](https://github.com/codywilliamson/diffle/commit/43d03ac96c8d56822abc5d9a3cd9fc5a4eee1bc8))


### Bug Fixes

* **build:** include license notice in distributables ([1a61a58](https://github.com/codywilliamson/diffle/commit/1a61a58b607ff1f3843197db29b4bfe76dd59503))

## [0.20.2](https://github.com/codywilliamson/diffle/compare/v0.20.1...v0.20.2) (2026-09-22)


### Bug Fixes

* **build:** gate releases with CI and smoke checks ([583fa78](https://github.com/codywilliamson/diffle/commit/583fa785e2fc546ced0ee7b440f41704475c4020))

## [0.20.1](https://github.com/codywilliamson/diffle/compare/v0.20.0...v0.20.1) (2026-09-22)


### Bug Fixes

* **build:** build release PR after publishing assets ([b7e2604](https://github.com/codywilliamson/diffle/commit/b7e26041af4306ecce09ad5c3a82c87ee234ef24))
* **server:** preserve dev proxy post origin guard ([b0c9b9a](https://github.com/codywilliamson/diffle/commit/b0c9b9a11e83b00c2264da5613260cb24d212f71))
* **server:** reject cross-origin post requests ([0e5be0b](https://github.com/codywilliamson/diffle/commit/0e5be0b6fd269097570892b758c19375f0ce3861))
* **server:** validate post origin against listener ([3fabcca](https://github.com/codywilliamson/diffle/commit/3fabccad1305e0c43262e374773a2bf1834e9aac))

## [0.20.0](https://github.com/codywilliamson/diffle/compare/v0.19.1...v0.20.0) (2026-09-22)


### Features

* **cli:** add mcp list and mcp restart ([f3f682f](https://github.com/codywilliamson/diffle/commit/f3f682f43eb673bbd21def5d0007d0ed16579588))
* **cli:** stop old mcp servers after update when no review is live ([ca2bec2](https://github.com/codywilliamson/diffle/commit/ca2bec2dc106db12e0bc11c102e16c4e3905ce65))


### Bug Fixes

* **cli:** swap the windows binary while mcp servers hold it open ([83108a0](https://github.com/codywilliamson/diffle/commit/83108a0260af0dcf1268549fceec3e0b3ca0f86d))

## [0.19.1](https://github.com/codywilliamson/diffle/compare/v0.19.0...v0.19.1) (2026-09-22)


### Bug Fixes

* **build:** stop the windows installer cleanly when diffle is running ([4aa86a2](https://github.com/codywilliamson/diffle/commit/4aa86a2424a2b6946db1c9d8ca5bb090a32ca703))
* **tests:** pin diff fixtures to lf line endings ([7cc550e](https://github.com/codywilliamson/diffle/commit/7cc550e4f870d96f4278d05c2f9d93c8f0bd0e27))

## [0.19.0](https://github.com/codywilliamson/diffle/compare/v0.18.0...v0.19.0) (2026-09-22)


### Features

* **cli:** announce new releases at launch and add update --check ([c823027](https://github.com/codywilliamson/diffle/commit/c823027371065128c2584f1c871b788365583f49))
* **ui:** polish comment box accessibility and spacing ([f31ed64](https://github.com/codywilliamson/diffle/commit/f31ed643c18385d7e3bd1349bc9efdb3dea09623))

## [0.18.0](https://github.com/codywilliamson/diffle/compare/v0.17.1...v0.18.0) (2026-09-22)


### Features

* **cli:** add diffle doctor for stale loupe-review plugins ([a4c7591](https://github.com/codywilliamson/diffle/commit/a4c7591814a3c8a29cda97f4e96263bd2adc43ae)), closes [#45](https://github.com/codywilliamson/diffle/issues/45)

## [0.17.1](https://github.com/codywilliamson/diffle/compare/v0.17.0...v0.17.1) (2026-09-22)


### Bug Fixes

* **build:** persist path and add leveled output in install.sh ([d983315](https://github.com/codywilliamson/diffle/commit/d98331527cc41cb1643f12a0a3453c62209b8d00)), closes [#39](https://github.com/codywilliamson/diffle/issues/39)
* **build:** revamp install.ps1 path handling and logging ([afba01f](https://github.com/codywilliamson/diffle/commit/afba01f0c3350e71ae221fc067b75932165fb919)), closes [#38](https://github.com/codywilliamson/diffle/issues/38)

## [0.17.0](https://github.com/codywilliamson/diffle/compare/v0.16.0...v0.17.0) (2026-09-22)


### Features

* add durable agent review workflow ([077a6de](https://github.com/codywilliamson/diffle/commit/077a6de84631cbc79ec1774abdfa12f5a98cdf84))
* **build:** installer scripts + Release Please release workflow ([83146cf](https://github.com/codywilliamson/diffle/commit/83146cfee0d397f8db1804126e75ceca9412ce85))
* **build:** set diffle.dev as the product homepage ([31a9bac](https://github.com/codywilliamson/diffle/commit/31a9bac4e7799eea3dee8fa0cd58d912baa28bb7))
* **cli:** --help, --version, --port, --no-open flags and a styled launch banner ([8e7a889](https://github.com/codywilliamson/diffle/commit/8e7a8893b6f428f6f05daed634dba5f75b2d4536))
* **cli:** add 'diffle update' to self-install the latest release ([92865a5](https://github.com/codywilliamson/diffle/commit/92865a5f18e1702d3797824ed8077d37d0154e90))
* **client:** compose domain stores via typed context ([da96cb4](https://github.com/codywilliamson/diffle/commit/da96cb4f68aed0b533d801efdfd337e09aace9f8))
* **client:** d5 design tokens, tailwind/shadcn aliases, themed surfaces ([534625b](https://github.com/codywilliamson/diffle/commit/534625b5588a01438de38379871337a094461447))
* **client:** diff rune store (load/refresh, keep-last-good) ([e8544dc](https://github.com/codywilliamson/diffle/commit/e8544dc4bb805e70413f3cd03a8d876d642231cd))
* **client:** prefs rune store with key + theme migration ([ae9edbd](https://github.com/codywilliamson/diffle/commit/ae9edbd26e93e97bf5298be32f9e7b2314f327ee))
* **client:** pure diff transforms — tree, word ranges, anchor reuse ([795e93d](https://github.com/codywilliamson/diffle/commit/795e93dd59b7a5a06381306528d18e94ab3147fa))
* **client:** review + comments rune stores ([5f79ead](https://github.com/codywilliamson/diffle/commit/5f79ead1988c79cd936b12dd1d75db7d8db056f2))
* **client:** shell renders loading, diff context, and error states ([6fd6b26](https://github.com/codywilliamson/diffle/commit/6fd6b26fba162511288dcec45a6c39616497ad14))
* **client:** typed /api/diff adapter with server error text ([610c3c8](https://github.com/codywilliamson/diffle/commit/610c3c848376321a08bcde9cd0cecf5f6d10fb00))
* **client:** typed adapters for every browser endpoint ([6d4e0cd](https://github.com/codywilliamson/diffle/commit/6d4e0cdffd9d68dd58c38355d7e33cb73283cd4d))
* **client:** ui rune store (overlays, selection, drawer) ([48cef99](https://github.com/codywilliamson/diffle/commit/48cef99b10270cd7cefb5c308f6787de209e13bd))
* **client:** viewed toggle + per-file unresolved counts ([65850d2](https://github.com/codywilliamson/diffle/commit/65850d229d6c7572bd44c18b2e35e207453e7b0d))
* **cli:** expose a global loupe bin and summarize the review in the launch banner ([ce9f0b6](https://github.com/codywilliamson/diffle/commit/ce9f0b6bc5337cc2280550c56643d5a3f6825069))
* **cli:** launch browse mode from the entry point ([3b61a66](https://github.com/codywilliamson/diffle/commit/3b61a666e3a469a620b9bd7bcb60e76561bb0401))
* **cli:** parse the browse command and optional path scope ([5e1ce83](https://github.com/codywilliamson/diffle/commit/5e1ce83547204105a40685ce7731cf8261468e02))
* **cli:** rebrand to diffle with a loupe-compatible command + product config ([cc88de2](https://github.com/codywilliamson/diffle/commit/cc88de2ea8e0d85d0771e631f13f0d37399088da))
* **cli:** resolve refs, run diff, serve, and open browser ([af7b389](https://github.com/codywilliamson/diffle/commit/af7b38936cfba87290dc3ec162a676797593f09c))
* **cli:** session registry with sessions and cleanup commands ([14a9e1a](https://github.com/codywilliamson/diffle/commit/14a9e1a326932bfea84bf09abb62cc22296f6884)), closes [#14](https://github.com/codywilliamson/diffle/issues/14)
* comment resolution, markdown compile preview, and review ux upgrades ([48118c7](https://github.com/codywilliamson/diffle/commit/48118c7e51c22a846a2ac5e3f7cb26e8b23fe62f))
* comment tags (nit/issue/question/praise) carried into the compiled prompt ([a1e93b0](https://github.com/codywilliamson/diffle/commit/a1e93b0fec31d28c8f19b153f1a7de9aa99527b8))
* **compiler:** compile a self-contained binary with embedded client + version ([e31e4cb](https://github.com/codywilliamson/diffle/commit/e31e4cbcecb97839557b6db6fdb3c0b051b9f8d0))
* **compiler:** compile review comments into an llm prompt ([ccefaec](https://github.com/codywilliamson/diffle/commit/ccefaecc01f081714d4c363d55db28074df23d0e))
* **compiler:** cross-target release build with a sha-256 manifest ([ce1647d](https://github.com/codywilliamson/diffle/commit/ce1647db140b87c163e97eb9ddffb5fa77dcddf9))
* **compiler:** exclude orphaned comments from the compiled prompt ([b1e130f](https://github.com/codywilliamson/diffle/commit/b1e130f8d94ad1eddc8420fd810f596e5ea1279c))
* **compiler:** include reply threads in compiled feedback ([fb8d0b1](https://github.com/codywilliamson/diffle/commit/fb8d0b1a31039d822fcafa2b30c0ce0912b2f35a)), closes [#10](https://github.com/codywilliamson/diffle/issues/10)
* **core:** add staleness predicate for orphaned comments ([a3d3f4c](https://github.com/codywilliamson/diffle/commit/a3d3f4c874d8ac38fcd0709bef3138cbf5ebbd06))
* **core:** DIFFLE_* env and ~/.diffle data dir with loupe fallbacks ([dbb7b56](https://github.com/codywilliamson/diffle/commit/dbb7b56a01e1ec0d19b517a94b9eb539222b455d))
* **demos:** add range + bigger file-tree takes, crossfade the reel ([3ea0e02](https://github.com/codywilliamson/diffle/commit/3ea0e0216716e75d26ec2534793a55e1e8f18969))
* **demos:** docs screenshot pipeline + curated gallery ([88ce190](https://github.com/codywilliamson/diffle/commit/88ce19064395ce87a68999b5cba24e958ea5a8f2))
* **demos:** playwright-captured, remotion-composited product walkthrough ([eb4e937](https://github.com/codywilliamson/diffle/commit/eb4e9376e11b66081f895128f50c4970db919327))
* **demos:** real screen-recorded video takes with zoom + captions ([1da8402](https://github.com/codywilliamson/diffle/commit/1da840267faad08e35432e0fbd0da1a46508f07f))
* **docs:** embed the product walkthrough + screenshots on the site ([64c1468](https://github.com/codywilliamson/diffle/commit/64c1468eef90e982e9d96bae5d1ee3edd0c7ada6))
* **docs:** give the Starlight docs the D5 treatment ([0ee0ca8](https://github.com/codywilliamson/diffle/commit/0ee0ca836ad7325c7017f8301085789e7e3de1c4))
* **docs:** rebuild the landing page in the D5 galley world ([c5ccd24](https://github.com/codywilliamson/diffle/commit/c5ccd248371e4460ec9c8e792b7035eafc4dc35c))
* hide .review from the review, with a settings toggle ([97b8cbe](https://github.com/codywilliamson/diffle/commit/97b8cbe8fd80255c15272ece523dde4fb8d20d21)), closes [#5](https://github.com/codywilliamson/diffle/issues/5)
* **parser:** parse unified git diff into structured json ([2ddbc89](https://github.com/codywilliamson/diffle/commit/2ddbc89306a741c9ab9aedcdcafe077239835ec5))
* **parser:** scan tracked files into an all-context diff for browse mode ([8612869](https://github.com/codywilliamson/diffle/commit/8612869f0d68c20d26584024e00586262c3c8b06))
* review context and both-sided comments ([d499b2d](https://github.com/codywilliamson/diffle/commit/d499b2d3811d8289d5d23aa3c70a5473a567580e))
* **server:** add router, handlers, and api tests ([812d725](https://github.com/codywilliamson/diffle/commit/812d725d5f768a998ec1b8995d4230b92d6ef2c5))
* **server:** check for updates via the GitHub Releases channel ([94605b6](https://github.com/codywilliamson/diffle/commit/94605b642d597b5a6fffab15f4cea8f46a49bae6))
* **server:** gzip api and static responses ([8f61f1a](https://github.com/codywilliamson/diffle/commit/8f61f1a9a20912c44c7ce9c18282ec4f78800c23))
* **server:** re-scan the codebase on refresh in browse mode ([9886416](https://github.com/codywilliamson/diffle/commit/98864164a6f3cd67be71ca1eb7dec779410597df))
* **server:** serve raw repo file bytes for markdown media ([c41f689](https://github.com/codywilliamson/diffle/commit/c41f689a558d25dee630cb9aced50bf648a88c55))
* **site:** enlarge motion gifs to a 2-up grid + click-to-expand lightbox ([093a7c6](https://github.com/codywilliamson/diffle/commit/093a7c669ced4526d0c5e43b112336fdf6ea941f))
* **store:** read/write .review and manage .gitignore ([171afa5](https://github.com/codywilliamson/diffle/commit/171afa560bb21fb0ea7502846ed78f883d285412))
* **store:** reopen approved review on rereview request ([99e3acf](https://github.com/codywilliamson/diffle/commit/99e3acfa2ad11de98141a85b5b74f3cd0f99f7c4)), closes [#7](https://github.com/codywilliamson/diffle/issues/7)
* **types:** add compile + file response shapes to the contract ([8186d44](https://github.com/codywilliamson/diffle/commit/8186d44056c732d2d448d2ae6897ce214241eecd))
* **ui:** adapt the review chrome for browse mode ([b1d9981](https://github.com/codywilliamson/diffle/commit/b1d9981ec01ad22efe23dff9c679aece65d8d687))
* **ui:** add a what's-new modal with auto-pop and a top-bar button ([ba8e9bb](https://github.com/codywilliamson/diffle/commit/ba8e9bb242446ea70ae7de5d8a75057a2bc2fe6d))
* **ui:** add transitions.dev motion tokens and shared helpers ([70f1fc0](https://github.com/codywilliamson/diffle/commit/70f1fc04d24779f8666f91f56b5bf2b23e9b735e))
* **ui:** add what's-new highlights data and selectors ([86b2d16](https://github.com/codywilliamson/diffle/commit/86b2d16d86b7b89d3b8e13c677b06fd0de15bb8b))
* **ui:** app shell, top bar, and file index (phase 2 slice 1) ([62879ea](https://github.com/codywilliamson/diffle/commit/62879ea34a1def2a44df8e5f51e485e2a94a242c))
* **ui:** build buildless preact diff-review frontend ([5bf875c](https://github.com/codywilliamson/diffle/commit/5bf875ca1496b6d583c2556275b72f1cef959358))
* **ui:** claude theme — warm ivory + charcoal variants on a four-way theme cycle ([93750f4](https://github.com/codywilliamson/diffle/commit/93750f4ac484b58d666e5088c0483923131763ce))
* **ui:** comment unchanged lines on either pane in side-by-side ([61a0b7d](https://github.com/codywilliamson/diffle/commit/61a0b7d471d8245fb23b0a5486792cd4431b1403))
* **ui:** dark mode, markdown preview, resizable sidebar, and diff fixes ([0692701](https://github.com/codywilliamson/diffle/commit/0692701cbd6c88cc9fe3f72ce44853146735d841))
* **ui:** drag across lines to select a range for a comment ([9f36dda](https://github.com/codywilliamson/diffle/commit/9f36dda59d14ed4d6dc96e530d83bc01956ce91d))
* **ui:** draggable sidebar resize handle ([e574fd3](https://github.com/codywilliamson/diffle/commit/e574fd384ac190f5a555da9923fc2d8c3dc09e08))
* **ui:** file tree filter box and viewed-progress bar ([113c4dd](https://github.com/codywilliamson/diffle/commit/113c4dd45089ccd5855b5694c2caa91b2179378d))
* **ui:** global view toggles, sticky headers, single-file view, update badge ([9b4f79d](https://github.com/codywilliamson/diffle/commit/9b4f79db7ba69cd35f6513ed03fb8eceb6cef5bf))
* **ui:** help, what's new, update badge, legacy prompt, shortcuts (slice 4) ([8f0bd71](https://github.com/codywilliamson/diffle/commit/8f0bd71c65922ed2cb20090780c936544997b080))
* **ui:** independent per-pane scroll in side-by-side + word-wrap toggle ([9f118ba](https://github.com/codywilliamson/diffle/commit/9f118baee3db319041c366e6ac2776d3bb266bae))
* **ui:** inline diff commenting — bubbles, ranges, threads (slice 2b) ([b515d08](https://github.com/codywilliamson/diffle/commit/b515d08f69f798578e5135460e117958b98dbccf))
* **ui:** intra-line word diff highlights on modified line pairs ([85204cf](https://github.com/codywilliamson/diffle/commit/85204cfda600b8057b9c4911b9c934db284d9043))
* **ui:** introduce proof desk design system ([98a89fe](https://github.com/codywilliamson/diffle/commit/98a89fe34bba6fe47f255027625c891d0412a51a))
* **ui:** keep shift-click to extend a comment range alongside drag ([6e44c42](https://github.com/codywilliamson/diffle/commit/6e44c423fdc60437c28f0d85b1c0c1523a50488e))
* **ui:** keyboard shortcuts (j/k/v/s/o/t/r/c) with a ? help overlay ([3ecb08c](https://github.com/codywilliamson/diffle/commit/3ecb08c1a0216b290c668f6937e6b7ed4613f9fd))
* **ui:** large-file lazy mount + manual load gate (slice 2c) ([301cfe8](https://github.com/codywilliamson/diffle/commit/301cfe8a59322a363eef127dc215abaa5a3957fa))
* **ui:** lazy-mount file bodies and guard giant files behind load-diff ([e51c682](https://github.com/codywilliamson/diffle/commit/e51c68285055898eeed29159ed32331e47d89bd3))
* **ui:** live diff refresh — re-run git diff per fetch plus a top-bar button ([8e326e2](https://github.com/codywilliamson/diffle/commit/8e326e2328383a50758cb564559d50664b5dc484))
* **ui:** live review sync with agent activity notice ([b044705](https://github.com/codywilliamson/diffle/commit/b0447059097144403c204365fc6d2686480ac332)), closes [#7](https://github.com/codywilliamson/diffle/issues/7) [#9](https://github.com/codywilliamson/diffle/issues/9)
* **ui:** make review workflow the homepage ([bb423bd](https://github.com/codywilliamson/diffle/commit/bb423bd7f584c40725ddffd8d9feeb61001c69a4))
* **ui:** motion + accessibility pass (phase 3) ([3f8a6fb](https://github.com/codywilliamson/diffle/commit/3f8a6fb82d0bca086fa91b941ecf6328901e5366))
* **ui:** motion pass — theme crossfade, tree slide, richer transitions ([700e91d](https://github.com/codywilliamson/diffle/commit/700e91df378710a625c7d515d6b320b113fe3a58))
* **ui:** multiline range comments and resizable side-by-side panes ([feaac51](https://github.com/codywilliamson/diffle/commit/feaac51633a5b2e003e0b0fe9e26ab5400a31ffe))
* **ui:** overlay motion from transitions.dev recipes ([cca12b2](https://github.com/codywilliamson/diffle/commit/cca12b21acd59e34d3222bab271d7b3f1890b590))
* **ui:** regroup the review header per direction c ([5b834bf](https://github.com/codywilliamson/diffle/commit/5b834bf7418de5b244343f310f4eb37ee62436f7)), closes [#13](https://github.com/codywilliamson/diffle/issues/13)
* **ui:** restore feedback preview modal + review popover reveal ([99e820c](https://github.com/codywilliamson/diffle/commit/99e820c60a62438f330efc45c5bab1ac19c87fdf))
* **ui:** review feedback motion from transitions.dev recipes ([5854e8e](https://github.com/codywilliamson/diffle/commit/5854e8ea59328c55cfe175dfaa0d610ba544cb39))
* **ui:** review outcome menu as a real popover with legible state ([3634beb](https://github.com/codywilliamson/diffle/commit/3634beb330fd76614e87c0071a8c782b35a5c7b1)), closes [#8](https://github.com/codywilliamson/diffle/issues/8)
* **ui:** review panel, outcomes, feedback copy, sync notice (slice 4) ([5cb4299](https://github.com/codywilliamson/diffle/commit/5cb4299f4010d8ed325940d0add18bde41bdbf26))
* **ui:** shell motion from transitions.dev recipes ([fdc7c25](https://github.com/codywilliamson/diffle/commit/fdc7c25f0c3ce60a621ed9537d6ff410a46160cd))
* **ui:** side-by-side, wrap, single-file, markdown preview, stale comments (slice 3) ([be093b4](https://github.com/codywilliamson/diffle/commit/be093b442e82699d5c4267310965185b2be0ddf0))
* **ui:** spin the refresh icon while re-running the diff ([f9ff41f](https://github.com/codywilliamson/diffle/commit/f9ff41f145c76fb40b8a4f6b100fb021cc3b65b6))
* **ui:** style the side-by-side scrollbars + shift-wheel horizontal scroll ([4cb3a16](https://github.com/codywilliamson/diffle/commit/4cb3a16b4cb52d6eba7aa4f159f3407eb7163f77))
* **ui:** surface orphaned comments in the compile modal ([1f682d1](https://github.com/codywilliamson/diffle/commit/1f682d18d8413749002db26f506660be9fbf4e1d))
* **ui:** threaded reviewer replies on comments ([af3c272](https://github.com/codywilliamson/diffle/commit/af3c2725405a59d8414eaf430c90da6d9b3f897b)), closes [#10](https://github.com/codywilliamson/diffle/issues/10)
* **ui:** unified diff view with syntax + word highlighting (slice 2a) ([a724c17](https://github.com/codywilliamson/diffle/commit/a724c17160a7a20734eb8a1d97c8ad29aa6b5764))


### Bug Fixes

* **build:** build client before source start ([42b0169](https://github.com/codywilliamson/diffle/commit/42b0169ddbcec2921450c8d90d0c409692086c3c))
* **build:** harden release installers ([7757090](https://github.com/codywilliamson/diffle/commit/77570907496fdfbad71bc2a98e0170fd47716246))
* **cli:** dev launcher reads both streams and strips vite's ansi ([3207e71](https://github.com/codywilliamson/diffle/commit/3207e71f20a71a82554507e0c1aeddf5b6cf6f24))
* **compiler:** fence the review context block so it renders as code ([056ce27](https://github.com/codywilliamson/diffle/commit/056ce273c64ae97c30fb3484f1a11ec16bb5bf87)), closes [#21](https://github.com/codywilliamson/diffle/issues/21)
* **demos:** drop the goofy outro tagline, clean sign-off ([43024ad](https://github.com/codywilliamson/diffle/commit/43024adefa6fd7061b33072a4c8e1b148d214e47))
* **hooks:** scope active reviews to agent chats ([72ef2d4](https://github.com/codywilliamson/diffle/commit/72ef2d4feae51a2445c88c8442ca37134c18597e))
* **mcp:** harden agent review handoff ([3f47525](https://github.com/codywilliamson/diffle/commit/3f47525c14c3bf8a1afbb54e795b11079440ab14))
* refresh pane scrolling and resolve origin refs ([7001fc1](https://github.com/codywilliamson/diffle/commit/7001fc12a1a605c0f860365ed2ae311bf75d6012)), closes [#1](https://github.com/codywilliamson/diffle/issues/1) [#2](https://github.com/codywilliamson/diffle/issues/2)
* **server:** preserve agent replies and status on comment save ([180bedd](https://github.com/codywilliamson/diffle/commit/180bedd968316ab07fbae45cc88b20aa55394ba8))
* **server:** reject absolute and symlinked paths outside the repo ([49c016c](https://github.com/codywilliamson/diffle/commit/49c016caf141cd314f3e6d6be659394c28600fd1))
* skip deleted tracked files in browse mode ([35637a1](https://github.com/codywilliamson/diffle/commit/35637a18910245e9c28066ebe5fb2bbcf3f4587c)), closes [#3](https://github.com/codywilliamson/diffle/issues/3)
* **store:** allow summary-only feedback and compile the reviewer summary ([c96e690](https://github.com/codywilliamson/diffle/commit/c96e690184083681d7ec659023d84d0d7d501676)), closes [#12](https://github.com/codywilliamson/diffle/issues/12)
* **store:** create .review lazily, only once there's a comment ([24cd33d](https://github.com/codywilliamson/diffle/commit/24cd33d724a229c57eb8b238652636f0d578bfa7))
* **ui:** align browse-mode comments under the code column ([9d8ae56](https://github.com/codywilliamson/diffle/commit/9d8ae5656d23ddf2dbbb80e038937166d17223ed)), closes [#4](https://github.com/codywilliamson/diffle/issues/4)
* **ui:** clear close timers on unmount and key notices by content ([a72915a](https://github.com/codywilliamson/diffle/commit/a72915aea1fe50f0f93f2e9fb74c7e846e1f362e))
* **ui:** collapse to a single line-number gutter in browse mode ([9611ee6](https://github.com/codywilliamson/diffle/commit/9611ee60e25344b14c34ba2929b04b292342827b))
* **ui:** comment editor padding, pinned comment box, readable tag badges ([2bee110](https://github.com/codywilliamson/diffle/commit/2bee11030e501e83632e64095156e51e978b887e))
* **ui:** give the split diff one scrollbar and side-anchored comments ([f687293](https://github.com/codywilliamson/diffle/commit/f687293c83e19d8552462add2bafde6c51fd8e04))
* **ui:** hide badge, delta, and split toggle in the browse diff-pane header ([2a95118](https://github.com/codywilliamson/diffle/commit/2a95118cd8d3a683e4ad001069ff7fd004fdac4c))
* **ui:** keep added and deleted files in unified view ([9b3de4a](https://github.com/codywilliamson/diffle/commit/9b3de4ad7726b863a609c7c6e4a968c870720000)), closes [#11](https://github.com/codywilliamson/diffle/issues/11)
* **ui:** keep narrow top-bar actions from shrinking ([502952f](https://github.com/codywilliamson/diffle/commit/502952f26753d49187072d777cd92a0ab85d1b36))
* **ui:** markdown preview layout, embedded images, and skeleton reveal ([e37436b](https://github.com/codywilliamson/diffle/commit/e37436bfb1f6e4a04acfe2c1c2aabc81e8627d3f))
* **ui:** preserve failed reply drafts ([8877a2d](https://github.com/codywilliamson/diffle/commit/8877a2d5cb8c2246974c26fe5d59b7c69103bec6))
* **ui:** render diff rows without the unsupported fragment shorthand ([fee95ef](https://github.com/codywilliamson/diffle/commit/fee95ef9844c1c30f547fc4485845e597141dde5))
* **ui:** responsive top-bar and code-cell layout ([9fccf76](https://github.com/codywilliamson/diffle/commit/9fccf76f962425bbecf79530a5ab0025d165ea68))
* **ui:** restore mobile tool overflow ([fb9a659](https://github.com/codywilliamson/diffle/commit/fb9a6596fabb7b7e9bf69c86fde35a258ff22fd3))
* **ui:** restore per-file view parity ([5584694](https://github.com/codywilliamson/diffle/commit/5584694e84464a7e42a5b4740fb3dba6f19504ce))
* **ui:** restore review workflow correctness ([87728be](https://github.com/codywilliamson/diffle/commit/87728be2f589822ddb814fc26d7e7091af80e3d6))
* **ui:** scroll side-by-side panes as one unit via uniform transform (no per-line clamping) ([ee04070](https://github.com/codywilliamson/diffle/commit/ee0407081d6fa030192cebbfd428a87daa5a7732))
* **ui:** send acknowledgeUnresolved as a boolean when approving ([1bc7f4d](https://github.com/codywilliamson/diffle/commit/1bc7f4daa81a42e464e1391c239afe7089ad271d))
* **ui:** side-by-side panes stay 50/50, long lines scroll within the pane ([7c957d3](https://github.com/codywilliamson/diffle/commit/7c957d32877d3f8fdb765ce6233e04cc0f61c522))
* **ui:** smooth the sidebar resize handle ([a958ff4](https://github.com/codywilliamson/diffle/commit/a958ff401e6450ba0632c4cb142f7d651b5b8bdf))
* **ui:** sticky file headers, collapse deleted files by default, diff reveal ([96271f7](https://github.com/codywilliamson/diffle/commit/96271f7b86231d492aae0e7a5b5e1338f8f8ed00))
* **ui:** stop the what's-new modal re-popping every launch ([d9809ca](https://github.com/codywilliamson/diffle/commit/d9809cac66a6e92407586570952a1414411f2f53))
* **ui:** tolerate query strings in markdown image targets and stop the hidden skeleton pulse ([69d1cd7](https://github.com/codywilliamson/diffle/commit/69d1cd782e3b0d3c7d43ebe9e72ce87db09b706b))


### Performance Improvements

* **server:** reuse the launch diff for the first /api/diff ([e4216c2](https://github.com/codywilliamson/diffle/commit/e4216c20ffbd009c990a3e9c28c7e77c63795b9f))

## [Unreleased]

## [0.15.a] — 2026-09-20

### Removed

- **Completion-hook review** — the optional completion hook for Loupe review has been removed.

## [0.15.1] — 2026-09-15

### Fixed

- **Feedback preview code blocks** — the diff context around a commented line rendered as a blockquote of run-together text instead of a code block, because the `>` markers on commented lines were read as Markdown quoting. The context block is now fenced, so line numbers, `+`/`-` markers, and the `>` highlight render as aligned code.

## [0.15.0] — 2026-09-15

### Added

- **Motion layer** — transitions.dev recipes across the review desk, timed from one motion-token scale in `motion.css`: modals and popovers scale and fade open and close faster than they open on every path, tooltips wait an intent delay, the open-comment badge pops and its digits re-enter on change, labels swap in place (Copy → Copied, Ready → Feedback sent), comment editors, saved cards and reply threads reveal with a cross-blur, a failed send shakes the composer, the sync notice grows in like a toast, tree folders expand as accordions with flipping chevrons, the viewed checkbox draws its check, the theme toggle cross-fades sun and moon, the loading label shimmers, and the mobile file drawer slides in. Everything honors reduced motion.
- **Session registry and cleanup** — every running Loupe server is recorded under the data directory, `loupe sessions` lists live and stale ones with their review status, `loupe cleanup` removes stale entries and stops finished servers after confirmation, the MCP server stops everything it launched on exit, and `start_review` reports stale sessions so agents can suggest cleanup.

### Fixed

- **Markdown preview** — rendered `.md` files had no padding, headings at body size, and broken repo-relative images. The preview now has a readable measure and heading scale, bordered code and tables, images served through `GET /api/raw`, external links that open in a new tab, and a skeleton loader that cross-fades into the content.
- **Completion-hook review ownership** — agent hooks now deduplicate only the review belonging to the same agent chat, so a review in one chat no longer blocks a new chat using the same repository; human-originated and legacy reviews remain unclaimed until explicitly handed off.

## [0.14.0] — 2026-09-04

### Changed

- **Review header regrouped** — file counts join the orientation side in a tonal wash, the review trigger and a neutral Preview button share one segment, view tools and utilities sit in washes instead of behind dividers, and phones get a single overflow menu so nothing scrolls off-screen.

### Fixed

- **Terminal reviews drop the open-count badge** — approved and cancelled reviews no longer show a red unresolved count beside their pill.
- **Cancel asks first** — cancelling a review with open comments or a drafted summary now confirms, matching Approve.
- **Count badge contrast** — the open-count digit clears AA in light mode.

## [0.13.1] — 2026-09-02

### Fixed

- **Summary-only feedback** — a reviewer summary with no comments can now be returned: the button enables, the record stores the summary as feedback, and the compiled Markdown carries a Reviewer summary section.

## [0.13.0] — 2026-09-01

### Added

- **Loupe proof-desk identity** — a custom split-aperture mark, editorial site typography, and one shared paper-and-ink design system now span the review app, overview, docs, and favicon.
- **Mobile file drawer** — narrow screens keep file filtering, viewed progress, directory navigation, and 44px touch targets instead of dropping the navigator.
- **Live review sync** — the review page polls its Review Record while visible, so agent replies, addressed marks, and rereview requests appear without a reload, with a quiet notice bar and a one-click diff refresh.
- **Reopen after approval** — an agent calling `request_rereview` on an approved review reopens it for another pass instead of failing, keeping the full activity trail in one record.
- **Threaded replies** — reviewers can answer directly under a comment; agent and reviewer replies render as one authored, timestamped thread and flow into the compiled Markdown feedback.

### Changed

- **Two complete appearance modes** — the old four-theme cycle is replaced by focused light-paper and dark-charcoal modes with OS fallback, persisted preference, accessible diff semantics, and legacy-setting migration.
- **Review workspace hierarchy** — repository context, view tools, feedback actions, inline comments, dialogs, focus states, and responsive behavior now use the proof-desk component language.
- **Overview and documentation site** — both static pages now demonstrate the real review loop in the same brand system, with refreshed screenshots, walkthrough media, and keyboard-accessible image inspection.
- **Interactive homepage review** — the homepage now demonstrates inspect, mark, return, and rereview as one accessible stateful artifact, with a dedicated mobile composition and shell-neutral installation copy.
- **Review outcome menu** — the review panel is a real popover that closes on Escape, click-outside, and after an action, returns focus to its trigger, and shows the review state and open-comment count as legible pills in the top bar.

### Fixed

- **Walkthrough capture selector** — the reproducible media script follows the current reviewer-summary field again.
- **Single-sided files stay unified** — added and deleted files never render side-by-side and hide the per-file split toggle, since only one side has content.
- **Approving with unresolved comments** — the acknowledgement flag is now sent as a boolean, so approving over open comments no longer fails.
- **Comment saves keep agent replies** — saving reviewer comments merges by id and preserves replies and addressed marks the agent wrote in the meantime.
- **Narrow top bar** — action buttons no longer shrink below their labels on phones; the strip scrolls instead.

## [0.12.0] — 2026-08-29

### Added

- **Durable Review Records** — reviews now live under the user's Loupe data directory with summaries, agent replies, addressed/resolved comments, explicit outcomes, and retained history.
- **Local MCP server** — six structured review tools power Codex and Claude Code integrations while keeping approval and resolution reviewer-owned.
- **Native and MCPB packaging** — Loupe compiles to a local executable and stages a validated platform bundle with its browser assets.
- **Manual feedback formats** — copy unresolved feedback as structured JSON or context-rich Markdown.
- **0.12 What's New** — the in-app release summary now introduces the agent loop, durable history, and optional completion hooks.
- **Agent walkthrough** — a reproducible Playwright capture uses a real Claude Code edit to demonstrate comment, feedback return, agent reply, rereview, resolution, and approval in WebM, MP4, and GIF formats.

### Changed

- **Loupe-native product language** — refreshed product copy and internal design tokens around Loupe's own review model.
- **Legacy `.review` handling** — existing files are never migrated automatically; reviewers choose import, confirmed removal, or ignore.
- **Release-quality review workflow** — review state uses plain-language labels, agent/manual next-step guidance sits beside the outcome controls, and feedback actions lead the toolbar.
- **Responsive review workspace** — mobile uses the full viewport for the diff, moves controls into a two-row toolbar, and presents review actions in a fitted sheet.
- **Legacy setting removed** — the obsolete `.review` visibility gear, persisted option, and supporting code are gone; legacy files stay hidden until explicitly imported.

### Fixed

- **Current-change agent reviews** — `HEAD` now resolves to the working tree, the MCP contract explicitly directs agents to `working`, and empty comparisons fail with an actionable error instead of opening a blank review.
- **Rereview summary authorship** — agent updates are stored on the agent's activity entry and shown read-only, while each reviewer outcome starts with a blank reviewer-owned summary field.
- **Codex plugin installation** — marketplace plugins now live at the repository root where Codex resolves them, and the documented repository-root install command works on a clean machine.

## [0.11.0] — 2026-08-17

### Added

- **Settings menu** — a gear in the top bar, holding one setting: **Review the `.review` file**. Settings live in `~/.loupe/state.json`, so they stick across launches even though each one picks a fresh port.

### Changed

- **`.review` stays out of the review** — it was only filtered from the untracked listing in working-tree mode, so a `.review` committed to the repo before loupe ever ran showed up as a reviewable file in branch, range, staged and browse listings. One filter now covers every mode. Turn the new setting on to review it like any other file.
- **`.review` is excluded via `.git/info/exclude`, not `.gitignore`** — `.gitignore` is tracked, so appending to it created a working-tree change that surfaced in the very review you were running. The exclude file is per-clone and never committed, and loupe writes it whether or not a `.gitignore` exists (it skips the write entirely when `.gitignore` already covers `.review`). Existing `.gitignore` entries are left alone.

## [0.10.3] — 2026-08-06

### Fixed

- **Browse-mode comments sit under the code again** — browse hides the old-line-number column, which dropped a `<td>` from every row while the comment row still spanned four columns. The comment box landed in a phantom column to the right of the code. The row and its comment row now derive their column count from the same place.

## [0.10.2] — 2026-08-06

### Fixed

- **`loupe browse` no longer dies on deleted files** — `git ls-files` reads the index, so it still lists tracked files that have been deleted from the working tree; reading the first one threw `ENOENT` and took the whole browse down. Deleted files are now dropped from the scan, and any other unreadable path (broken symlink, permissions) is skipped instead of aborting it.

## [0.10.1] — 2026-08-04

### Fixed

- **Fresh long lines can always scroll in side-by-side view** — re-running a diff now remeasures each changed pane even when the file path is unchanged, so a newly introduced long line gets the correct independent horizontal scrollbar.
- **Remote-only branches resolve automatically** — when a ref is not available locally, loupe now tries the matching `origin/<ref>` for both branch and range reviews.

## [0.10.0] — 2026-07-05

Performance overhaul for large diffs and large codebases. Baseline: a 150-file / 40k-line diff froze the tab for minutes and shipped 11 MB of JSON. Now it paints in ~3 seconds, stays smooth, and ships ~1 MB.

### Added

- **Giant-file guard** — files over 2,000 diff lines start collapsed behind a "Load diff (N lines)" note, so one monster lockfile can't stall the whole review. One click loads it.

### Changed

- **Lazy-mounted file bodies** — file sections render as height-preserving placeholders until you scroll near them (with a generous lookahead), then mount for real and unmount again when far away. The DOM stays small no matter how big the diff; open comment editors pin their section so drafts survive scrolling away and back.
- **Isolated re-renders** — commenting, drag-selecting, and selecting files now re-render only the file section you're touching instead of every file in the diff; drag-select is also frame-throttled. Large diffs no longer stutter while you work.
- **Gzipped responses** — the server now gzips API and static responses (~10× smaller diff payloads on the wire).
- **Faster startup** — the pinned CDN modules are preconnected and module-preloaded so the first paint isn't gated on a discovery waterfall.

## [0.9.1] — 2026-06-24

### Fixed

- **"What's new" modal no longer reappears every launch** — the dismissed version was remembered in `localStorage`, but loupe serves on a random port each run, so every launch was a fresh origin with no memory. The seen version now persists per-user in `~/.loupe/state.json`, so once you've dismissed it, it stays dismissed across repos and launches.
- **Couldn't drag the resizers** — because the what's-new modal popped on every launch, its full-screen backdrop quietly intercepted the very first resize drag (sidebar and side-by-side panes). With the modal fixed, both resizers grab as expected.

### Changed

- **Restyled the "what's new" modal** — it no longer borrows the wide compile-modal frame; it's a compact 460px card with a sparkles badge, version/date subtitle, and accent-marked highlights.

## [0.9.0] — 2026-06-24

### Added

- **Codebase browse mode** — `loupe browse [path]` opens the whole tracked codebase (optionally scoped to a subtree) in the same review UI, so you can read every file and leave inline questions/notes, then **Compile Review Prompt** to feed an LLM for onboarding or learning. Comments share the existing `.review` store.
- **"What's new" modal** — on the first run of a new version, loupe pops a curated highlights modal; reopen it anytime from the top-bar sparkles button or the `n` shortcut.
- **Independent side-by-side scrolling** — each side-by-side pane now has its own slim horizontal scrollbar (drag it, or **Shift**+scroll over the pane), so a long line scrolls that pane on its own without shoving the other. Fixes long lines overlapping across panes.
- **Word-wrap toggle** — a top-bar button (and the `w` shortcut) turns line wrapping on/off in both unified and side-by-side; off by default. Applies in browse mode too.
- **Comment either pane in side-by-side** — unchanged lines can now be commented on the left (old) pane too, not just the right; the comment remembers its side.

## [0.8.1] — 2026-06-23

### Fixed

- **Top-bar layout at narrow viewports** — left side now shrinks and truncates the ref label instead of colliding with the right side; file count and delta hidden below 640px (visible in the file tree anyway)
- **Code cells no longer wrap** — diff lines scroll horizontally instead of reflowing onto multiple rows
- **"Compile Review Prompt" button stays on one line** — no longer wraps at small widths

### Added

- **Multiline comment gestures in the shortcuts help** — drag the gutter or shift-click to select a range, now documented in the `?` overlay

## [0.8.0] — 2026-06-16

### Added

- **Orphaned-comment cleanup** — when the code moves on and a comment's line or file leaves the current diff, the comment used to disappear from the view while still bloating the compiled prompt. Such orphaned comments are now gathered in the *Compile Review Prompt* dialog under **From earlier reviews**, each with resolve and delete, so every saved comment stays reachable

### Fixed

- **Stale comments no longer leak into the compiled prompt** — comments whose anchor is absent from the current diff are excluded (like resolved ones), so prompts only contain notes about code you're actually reviewing

## [0.7.0] — 2026-06-16

### Added

- **Resolve comments** — mark a comment resolved instead of deleting it; it stays in the thread (dimmed, with a badge) but drops out of the compiled prompt and the open-comment counts, and reopens with one click
- **Markdown preview in the compile dialog** — *Compile Review Prompt* now renders as formatted markdown by default, with a toggle to the raw source; the copy button reads **Copy as Markdown**
- **Loading screen** — an animated indicator while the initial diff loads, instead of a bare "Loading…" line

### Changed

- **Range comments from the line numbers** — drag across the line-number gutter (or shift-click a second line) to select a range; the hover bubble still works too
- **Markdown opens as a diff** — `.md` files now show their changes by default so edits are obvious; the per-file Preview toggle still renders them
- **`.review` is created lazily** — only your first comment writes the file and appends it to `.gitignore`; just browsing or marking files viewed no longer touches your repo
- Site redesigned as a self-demonstrating review session — the landing page is a diff under review (hunk pills, struck-through deletions, comment-card copy), with a mobile-first layout, active-section highlighting, and a scrollable nav on the docs page

### Performance

- Faster initial load on large diffs: the launch-time diff is served for the first request instead of re-running `git diff`, and syntax highlighting is computed once per hunk (no per-line language auto-detection)

## [0.6.0] — 2026-06-09

### Added

- **Claude themes** — the theme button now cycles light → dark → claude → claude dark; the new pair are warm Anthropic-inspired palettes (ivory paper / soft charcoal, terracotta accents)
- **Word-level diff highlights** — the changed segment inside a modified line pair is tinted in both unified and side-by-side views
- **Keyboard shortcuts** — `j`/`k` walk files, `v` toggles viewed, `s` split, `o` single-file view, `t` theme, `r` refresh, `c` compile, `?` opens a shortcut overlay, `Esc` closes dialogs
- **Comment tags** — label a comment `nit`, `issue`, `question`, or `praise`; pills in the UI, `**[tag]**` prefixes in the compiled prompt
- File-tree **filter box** and a **viewed-progress bar** in the sidebar
- CLI flags: `--port <n>`, `--no-open`, `--version`, `--help` — plus a styled launch banner
- **Landing + docs site** on GitHub Pages ([codywilliamson.github.io/loupe](https://codywilliamson.github.io/loupe/)), deployed by a workflow

### Changed

- Selecting a file in the tree now tracks the current file in all-files view too (powers `j`/`k`/`v`)

## [0.5.0] — 2026-06-04

### Added

- Untracked files now appear in the working-tree view, rendered as additions you can comment on — previously `git diff` hid new, un-added files
- Diff-context header in the top bar: the repo, the diff mode (working tree / staged / branch / range), and the source → target refs, so you always know what you're reviewing
- Comment on **both sides** in side-by-side view, and on removed (old) lines in unified view too — comments remember their side and the exported prompt labels them `Old line N`
- Styled, state-aware hover tooltips on the top-bar icon buttons

### Fixed

- Multi-line comment selection (drag or shift-click) works again when a file has scrolled under the sticky header
- The global side-by-side toggle no longer gets stuck — switching all files is reliable in both directions
- The inline comment box now opens under the side you clicked instead of always the left
- loupe no longer lists its own `.review` file as a changed file
- Side-by-side comments no longer store a broken line reference

## [0.4.0] — 2026-06-03

### Added

- Global view toggles in the top bar: switch **all** files between unified and side-by-side at once, and a **single-file view** that shows one file at a time (click a file in the tree to swap). Both choices persist across reloads, like dark mode
- Sticky file headers: the file name stays pinned at the top while you scroll through its diff
- Update-available badge: a pulsing dot appears next to the wordmark when a newer loupe release exists on origin; click it for the `git pull` command to update
- Diff refresh: a top-bar button re-runs `git diff` in place (and a browser reload now picks up repo changes too), so you can review continuously while an agent edits

### Changed

- Multi-line comments: click-and-drag across lines to highlight a range, then comment — shift-click a second line still extends a range too

## [0.3.0] — 2026-06-02

### Added

- Dark mode with a top-bar toggle (persisted; follows the OS preference by default)
- Markdown files render as a preview by default, with a toggle to the raw diff
- Multiline (range) comments — shift-click a second line to extend the selection; the compiled prompt renders `Lines A–B`
- Resizable sidebar and resizable side-by-side panes (draggable dividers)
- PowerShell syntax highlighting (`.ps1` / `.psm1` / `.psd1`)

### Fixed

- Side-by-side view no longer collapses the right-hand pane
- The inline-comment bubble no longer shifts the line on hover

## [0.2.1] — 2026-06-02

### Documentation

- Document the Windows PowerShell `$PROFILE` install for the global `loupe` command

## [0.2.0] — 2026-06-02

### Added

- Installable `loupe` command — `bin` entry + `#!/usr/bin/env bun` shebang, so `bun link` (macOS/Linux) or a shell function (Windows) runs loupe from any git repo
- Launch banner now summarizes the ref and changed-file count

## [0.1.0] — 2026-06-02

### Added

- Unified and side-by-side git diff viewer with a focused review UI
- Inline line-level and file-level comments, persisted to `.review`
- Viewed-file tracking in the sidebar
- **Compile Review Prompt** — export all comments as a structured LLM prompt
- CLI modes: working tree, staged, branch, and commit-range diffs
