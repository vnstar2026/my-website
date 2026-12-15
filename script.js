
* {
  box-sizing: border-box;
}

:root {
  color-scheme: dark;
  --bg: #111114;
  --panel: #191a1e;
  --line: #303137;
  --muted: #a3a5ac;
  --blue: #4b9cff;
}

html,
body {
  margin: 0;
  width: 100%;
  height: 100%;
  background: var(--bg);
  color: #e4e4e7;
  font: 14px Arial, Helvetica, sans-serif;
}

button,
input,
select {
  font: inherit;
}

button {
  cursor: pointer;
  color: inherit;
}

/* MAIN LAYOUT */

.app {
  height: 100vh;
  min-height: 620px;
  display: grid;
  grid-template-columns: 72px 360px minmax(0, 1fr);
  grid-template-rows: 66px minmax(0, 1fr);
}

/* LEFT NAVIGATION */

.rail {
  grid-column: 1;
  grid-row: 1 / 3;
  background: #17181c;
  border-right: 1px solid #303137;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 7px;
}

.logo {
  height: 66px;
  width: 72px;
  background: #1263d7;
  display: grid;
  place-items: center;
  font-size: 38px;
  border-bottom: 1px solid #397fe0;
  margin-bottom: 4px;
}

.rail button {
  width: 54px;
  height: 47px;
  background: transparent;
  border: 0;
  border-radius: 5px;
  color: #bfc1c7;
  font-size: 25px;
}

.rail button:hover {
  background: #292b31;
}

.rail button.active {
  color: #4d9dff;
  border: 1px solid #355d89;
}

.rail-bottom {
  margin-top: auto;
  padding-bottom: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

/* TOP BAR */

.topbar {
  grid-column: 2 / 4;
  grid-row: 1;
  background: #292a2f;
  border-bottom: 1px solid #3b3c42;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 21px;
  font-size: 27px;
  color: #c8c9ce;
}

.user {
  font-size: 25px;
}

/* FILTER SIDEBAR */

.filters {
  grid-column: 2;
  grid-row: 2;
  background: #17181c;
  border-right: 1px solid #34353b;
  padding: 15px 14px;
  overflow: auto;
}

.search-row {
  display: grid;
  grid-template-columns: 1fr 42px 26px;
  gap: 7px;
}

.search-row input,
.events-filter input {
  height: 39px;
  background: #292b30;
  border: 1px solid #383a41;
  border-radius: 5px;
  color: #eee;
  padding: 0 12px;
  min-width: 0;
}

.search-row button {
  background: #25272c;
  border: 1px solid #36383f;
  border-radius: 5px;
  color: #c8cbd1;
  font-size: 22px;
}

/* DATE RANGE */

.range {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  margin-top: 13px;
  border: 1px solid #383a41;
  border-radius: 5px;
  overflow: hidden;
}

.range button {
  height: 38px;
  background: #202126;
  border: 0;
  border-right: 1px solid #34363d;
  color: #c7c8ce;
}

.range button:last-child {
  border: 0;
}

.range .chosen {
  color: #4b9cff;
}

/* SEVERITY FILTER */

.severity {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 5px;
  margin: 12px 0 18px;
}

.sev {
  height: 30px;
  border: 1px solid #3a3b40;
  background: #202126;
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 3px;
}

.sev i {
  width: 9px;
  height: 5px;
  border-radius: 1px;
  background: #45464c;
}

.green i:first-child {
  background: #39bd78;
}

.yellow i:nth-child(-n+2) {
  background: #e3cb37;
}

.orange i:nth-child(-n+3) {
  background: #ed9a24;
}

.red i {
  background: #e76570;
}

/* RADIO FILTER */

.radio-row {
  display: flex;
  gap: 15px;
  align-items: center;
  flex-wrap: wrap;
  padding: 0 7px 17px;
  border-bottom: 1px solid #303137;
}

.radio-row label,
.filter-section label {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #d2d3d7;
  min-height: 32px;
  white-space: nowrap;
}

input[type="checkbox"],
input[type="radio"] {
  width: 19px;
  height: 19px;
  accent-color: #4097ff;
  margin: 0;
}

/* CATEGORY AND EVENT FILTERS */

.filter-section {
  padding: 16px 7px 14px;
  border-bottom: 1px solid #303137;
}

.filter-section h3 {
  font-size: 14px;
  margin: 0 0 9px;
  display: flex;
  justify-content: space-between;
  color: #eee;
}

.filter-section label {
  font-size: 14px;
}

.events-filter input {
  width: 100%;
  background: #111216;
  margin: 4px 0 8px;
}

.events-filter a {
  display: block;
  color: #388ff2;
  text-decoration: none;
  margin: 13px 0 0;
}

/* NETWORK INFORMATION */

.network-info {
  font-size: 10px;
  line-height: 1.8;
  color: #858992;
  padding: 13px 7px;
}

.network-name {
  font-size: 12px;
  color: #dce2e9;
  font-weight: bold;
}

.green-dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  background: #39bd78;
  border-radius: 50%;
  margin-right: 6px;
}

/* MAIN LOG TABLE */

.logs {
  grid-column: 3;
  grid-row: 2;
  min-width: 0;
  display: flex;
  flex-direction: column;
  background: #111114;
  overflow: hidden;
}

.table-wrap {
  overflow: auto;
  flex: 1;
}

table {
  width: 100%;
  min-width: 900px;
  border-collapse: collapse;
  table-layout: fixed;
}

thead {
  position: sticky;
  top: 0;
  background: #151519;
  z-index: 1;
}

th {
  text-align: left;
  height: 49px;
  padding: 0 12px;
  font-size: 14px;
  border-bottom: 1px solid #303137;
  white-space: nowrap;
}

td {
  height: 37px;
  padding: 0 12px;
  border-bottom: 1px solid #292a2f;
  color: #d5d5d9;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

tbody tr:hover {
  background: #202127;
}

/* TABLE COLUMN WIDTHS */

.cat {
  width: 112px;
}

.event {
  width: 285px;
}

.sevcol {
  width: 110px;
}

.date {
  width: 190px;
}

/* SEVERITY BARS */

.bars {
  display: flex;
  gap: 3px;
  align-items: center;
}

.bars i {
  width: 10px;
  height: 5px;
  background: #393a40;
  border-radius: 1px;
}

.bars i:first-child {
  background: #39bd78;
}

/* SAMPLE / USER-ENTERED LABELS */

.manual {
  font-size: 9px;
  color: #aeb4bd;
  border: 1px solid #555963;
  border-radius: 3px;
  padding: 2px 4px;
  margin-left: 5px;
}

/* PAGINATION */

.pager {
  height: 62px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 16px;
  flex: none;
  font-size: 13px;
}

.pager button {
  height: 33px;
  width: 34px;
  background: #191a1e;
  border: 1px solid #303137;
  border-radius: 4px;
  color: #777;
}

.pager .rows-label {
  margin-left: 22px;
}

.pager select {
  height: 36px;
  background: #202126;
  color: #ddd;
  border: 1px solid #303137;
  border-radius: 4px;
  padding: 0 10px;
}

/* DISCLAIMER */

.disclaimer {
  padding: 8px 15px;
  border-top: 1px solid #292a2f;
  color: #858891;
  font-size: 10px;
  line-height: 1.4;
}

/* RESPONSIVE DESIGN */

@media (max-width: 900px) {
  .app {
    grid-template-columns: 58px 285px minmax(0, 1fr);
  }

  .logo {
    width: 58px;
  }

  .filters {
    padding: 12px 9px;
  }
}

@media (max-width: 650px) {
  .app {
    grid-template-columns: 50px minmax(0, 1fr);
    grid-template-rows: 58px 360px minmax(420px, 1fr);
    height: auto;
    min-height: 100vh;
  }

  .logo {
    width: 50px;
    height: 58px;
  }

  .topbar {
    grid-column: 2;
    font-size: 22px;
  }

  .filters {
    grid-column: 2;
    grid-row: 2;
    max-height: 360px;
    border-right: 0;
    border-bottom: 1px solid #333;
  }

  .logs {
    grid-column: 2;
    grid-row: 3;
    min-height: 420px;
  }

  .rail {
    grid-row: 1 / 4;
  }

  .rail button {
    width: 44px;
  }
}
