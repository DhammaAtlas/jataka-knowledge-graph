# StPageFlip 2.0.7 (MIT)
Official npm archive: https://registry.npmjs.org/page-flip/-/page-flip-2.0.7.tgz
Upstream: https://github.com/Nodlik/StPageFlip
Unmodified ESM SHA-256: b718faafca6856bff51629baedeff601e2cc59482e951105bdbd6e46978cca38.
The one intentional local patch to Render.start() exits its animation loop
once the engine's root dist element is removed by destroy(). Without that
guard every resize, language change, or new book retains a forever-running
animation frame. All turning, folding, drag and lighting code remains upstream.
The original MIT licence is included. No CDN request is required at runtime.
