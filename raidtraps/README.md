# raidtraps

Failure memory for this repo. It records what broke, why, and which check catches it next time. It does not certify a build.

Run the checks from the folder that holds a copy of this repo named `EARLYWINE-PRESIDENTIAL-BLUEPRINT`:

```
python3 -m http.server 8099 &
python3 EARLYWINE-PRESIDENTIAL-BLUEPRINT/raidtraps/checks/art_lanes.py /tmp/shots 768,384,1280
python3 EARLYWINE-PRESIDENTIAL-BLUEPRINT/raidtraps/checks/nav_tile.py
python3 EARLYWINE-PRESIDENTIAL-BLUEPRINT/raidtraps/checks/aegis_explorer.py
bash EARLYWINE-PRESIDENTIAL-BLUEPRINT/ticker-build/scraper/test/e2e.sh
```

They need Python Playwright and Chrome. Set `SITE=https://lokivelli316.github.io/EARLYWINE-PRESIDENTIAL-BLUEPRINT/` to check the live site, and `CHROME=` if Chrome is somewhere else.
