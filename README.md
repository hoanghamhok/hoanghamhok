<a href="https://github.com/hoanghamhok/hoanghamhok/tree/main/scene" title="View the source code for this pixel art scene">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="./assets/rain.png">
    <img width="100%" src="./assets/rain.webp" alt="A desk by a rainy window at night, with a phở shop across the street">
  </picture>
</a>

<h2>Hi, I’m Hoàng. &nbsp;<img src="./assets/noodles.svg" width="28" height="28" align="absmiddle" alt=""></h2>

<picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/nap-still.svg"><img align="right" width="18%" src="./assets/nap.svg" alt="A ginger cat asleep on two books"></picture>

<p>I’m a <b>software engineer</b> in Hanoi. I’ve spent a year on web apps and APIs at Deepsync and done a data internship at VinFast.</p>

<p><a href="https://hoanghamhok.github.io"><img src="./assets/links/portfolio.svg" height="38" alt="Portfolio"></a> <a href="mailto:mihhoang307@gmail.com"><img src="./assets/links/email.svg" height="38" alt="Email"></a></p>

<p>On my own, I build <b>computer vision apps</b> and <b>data pipelines</b>, mostly with Python and SQL.</p>

<p>Somehow two of them are about rain. One reads flood levels from <a href="https://github.com/hoanghamhok/flood-level-vn">street photos in Vietnam</a>. The other asks whether <a href="https://github.com/hoanghamhok/ecommerce-data-platform">rain helps explain late deliveries</a> across nearly 100,000 orders in Brazil. Only a little: orders shipped on rainy days were <b>4.7 percentage points</b> more likely to arrive late, and within the same state and month the gap fell to <b>1.3 points</b>.</p>

<h2><img src="./assets/tools-box.svg" width="26" height="26" align="absmiddle" alt=""> &nbsp;Tools I use</h2>

<p><img src="./assets/tools/python.svg" height="38" alt="Python"> <img src="./assets/tools/sql.svg" height="38" alt="SQL"> <img src="./assets/tools/typescript.svg" height="38" alt="TypeScript"> <img src="./assets/tools/pytorch.svg" height="38" alt="PyTorch"> <img src="./assets/tools/opencv.svg" height="38" alt="OpenCV"><br><img src="./assets/tools/postgres.svg" height="38" alt="Postgres"> <img src="./assets/tools/dbt.svg" height="38" alt="dbt"> <img src="./assets/tools/airflow.svg" height="38" alt="Airflow"> <img src="./assets/tools/docker.svg" height="38" alt="Docker"> <img src="./assets/tools/fastapi.svg" height="38" alt="FastAPI"></p>

<h2><img src="./assets/files.svg" width="26" height="26" align="absmiddle" alt=""> &nbsp;Selected projects</h2>

<table>
<tr>
<td width="50%" valign="top">
<a href="https://github.com/hoanghamhok/PetroCal"><img width="100%" src="./assets/petrocal.png" alt="A motorbike at a petrol station at night, with a ginger cat watching"></a>
<h3><a href="https://github.com/hoanghamhok/PetroCal">PetroCal</a></h3>
<p>What will a trip cost in fuel? PetroCal works it out from current prices in Vietnam. Its AI assistant got <b>26 of 30</b> new questions right and declined the other four.</p>
<p><a href="https://github.com/hoanghamhok/PetroCal/blob/main/docs/demo.webp">Watch the demo&nbsp;↗</a></p>
</td>
<td width="50%" valign="top">
<a href="https://github.com/hoanghamhok/flood-level-vn"><img width="100%" src="./assets/flood.png" alt="Motorbike parked on a flooded Vietnamese street"></a>
<h3><a href="https://github.com/hoanghamhok/flood-level-vn">Flood Level VN</a></h3>
<p>The app estimates flood levels from the waterline on cars and motorbikes. It runs in your browser, so your photos stay on your device.</p>
<p><a href="https://hoanghamhok.github.io/flood-level-vn/">Try the demo&nbsp;↗</a></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://github.com/hoanghamhok/smart-vision"><img width="100%" src="./assets/vision.png" alt="A backpack left on a station bench"></a>
<h3><a href="https://github.com/hoanghamhok/smart-vision">Smart Vision</a></h3>
<p>I track people and objects in video. A change in the background can reveal an item left behind, even if the model can’t name it.</p>
<p><a href="https://github.com/hoanghamhok/smart-vision/blob/main/smartvision/rules.py">See the alert rules&nbsp;↗</a></p>
</td>
<td width="50%" valign="top">
<a href="https://github.com/hoanghamhok/lending-recon-tsql"><img width="100%" src="./assets/ledger.png" alt="A computer matching payments to receipts beside stacks of coins"></a>
<h3><a href="https://github.com/hoanghamhok/lending-recon-tsql">Loan payments</a></h3>
<p>I matched receipts, gateway payments and ledger entries in SQL. The checks caught all <b>1,134 planted errors</b> across 30,000 simulated loans.</p>
<p><a href="https://github.com/hoanghamhok/lending-recon-tsql/blob/main/sql/04_reconcile.sql">Read the SQL&nbsp;↗</a></p>
</td>
</tr>
</table>

<p><a href="https://github.com/hoanghamhok/credit-risk-scoring">Credit scoring on Prosper loans</a> &nbsp;·&nbsp; <a href="https://github.com/hoanghamhok/pawn-dwh">Lending data warehouse</a> &nbsp;·&nbsp; <a href="https://github.com/hoanghamhok/ecommerce-data-platform">Olist deliveries</a> &nbsp;·&nbsp; <a href="https://github.com/hoanghamhok/API-Mock-Platform">Mock API server for OpenAPI specs</a> &nbsp;·&nbsp; <a href="https://github.com/hoanghamhok?tab=repositories">All repositories →</a></p>

<details>
<summary><img src="./assets/crt.svg" width="23" height="23" align="absmiddle" alt=""> &nbsp;<b>How does the rain in the banner work?</b></summary>
<br>
<p>The whole street fits on a <b>320 × 112</b> canvas. The JavaScript draws 12 frames a second, each with the same random seed. That keeps the buildings still while the rain falls. The banner loops through all 96 frames as a WebP. Watch the cup of noodles for a few seconds and you’ll see the steam drift up.</p>
<p><a href="https://github.com/hoanghamhok/hoanghamhok/tree/main/scene">Explore the scene</a> &nbsp;·&nbsp; <a href="https://github.com/hoanghamhok/hoanghamhok/blob/main/scene/rain.js">Read the JavaScript</a></p>
</details>
