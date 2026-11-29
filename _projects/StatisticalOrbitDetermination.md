---
layout: page
title: Statistical Orbit Determination
description: 2024 | UCSD Course Project | Individual
img: assets/img/Orbits/OrbitsCover.png
importance: 6
category: All Projects

year: 2024
img_alt: "MATLAB plot of overlapping elliptical orbit estimates"
banner_position:
---

<h3>Goal</h3>
<p>Estimate the location of a satellite in low Earth orbit by combining observations from 3 ground viewpoints with propagated orbital dynamics, producing an approximate location ellipsoid with a Kalman filter.</p>

<p><i><b>Skills:</b> MATLAB · Python · Mission design · Orbit determination · Kalman filtering · Function development · Technical writing</i></p>

<div class="row">
    <div class="col-sm-5 mt-2 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/Orbits/OrbitsCover.png" title="Orbit Estimates" alt="MATLAB plot of overlapping elliptical orbit estimates" class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-sm-7 mt-2 mt-md-0">
        <h3>My Contributions</h3>
        <ul>
            <li>Created functions in MATLAB and Python to convert position and velocity vectors to Keplerian orbital elements and back.</li>
            <li>Created functions in MATLAB and Python to propagate orbital dynamics considering the system as a 2 body problem using the J2 Earth oblateness constant.</li>
            <li>Used a batch processor to estimate state deviation.</li>
            <li>Produced a volume ellipsoid in MATLAB representing the approximate location of a low Earth orbit satellite.</li>
        </ul>
    </div>
</div>
<br>
<h3>Outcome</h3>
<p><b>  </b></p>
<p>Produced a MATLAB volume ellipsoid representing the approximate location of a satellite in low Earth orbit, built on a reusable set of MATLAB and Python orbital mechanics functions.</p>
