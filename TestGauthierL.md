# Test — Gauthier L.

## Selected scenarios

I focused first on the scenarios related to creating data: creating a checklist and a textnote, and adding the file upload feature. After each creation, I also check that the information appears correctly on the dashboard, to make sure the whole flow works as expected.
With more time, I would also have added the archive and delete scenarios for both checklist and textnote.

## Why I selected them

These are the main and most important features of a note‑taking app. Being able to add, save, and display notes properly is essential, so it made sense to automate these parts first.
I also added negative scenarios to verify that creation only works when the fields are filled in, to avoid empty blocks appearing in the dashboard. These tests are skipped because they are currently failing, and unfortunately I didn’t have enough time to fix them.

## Scenarios intentionally not automated

I didn’t automate the Add Photo feature because there is currently a blocking bug: once the camera is opened, you can’t exit it. Since the feature isn’t stable yet, I prefer to wait before writing E2E tests for this part.

## AI tools and prompts used

I worked with VS Code and Claude Code. Claude helped me set up the project structure: BrowserStack configuration, fixtures, page objects, and the spec files. It also helped me write the README, the documentation, and some methods, like the file upload.
I also used BrowserStack to find the locators through App Live / Appium Inspector, and to run my tests on a real device.
