# Local

> The owner runs the coordinator and workers as sessions on one machine; builds, tests and browsers run in containers there. The host is the shared constraint.

Where it backs up:

- **Host memory:** parallel builds, browsers or training run out of RAM and get killed. Measure free memory and kills.
- **Host CPU:** tests slow down and time out under load. Measure load and reruns that pass.
- **Owner at the terminal:** permission prompts stall workers. Measure time blocked on a prompt.
- **Model plan:** usage limits on the AI plan. Measure % used and the run-out date.
