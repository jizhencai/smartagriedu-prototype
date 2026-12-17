/* EDIT THIS FILE to change titles, text and resource links.
   This is demonstration content, not the approved AI4AgroIoT curriculum.
   Resource links may be relative files or public https:// Drive links.
   Set url: "" for a resource that is not available yet. */
window.SITE_CONTENT = {
  name: "SmartAgriEdu",
  project: "AI4AgroIoT",
  introduction: "Explore learning materials, practical activities and datasets for AI and IoT in precision agriculture.",
  notice: "Interactive prototype · Illustrative content; module titles and learning materials are awaiting consortium validation.",
  modules: [
    {
      id: "demo-htp",
      title: "High-throughput phenotyping",
      tag: "Demonstration module",
      description: "Discover how imaging and sensing can turn plant observations into useful measurements.",
      author: "Jizhen Cai · UniLaSalle",
      prerequisites: "Basic plant science. Familiarity with a spreadsheet is useful for the sample activity.",
      objectives: ["Distinguish a plant trait from its measurement.", "Interpret a simple vegetation index.", "Recognise limitations in remotely sensed observations."],
      units: [
        {
          id: "lu01",
          title: "From plant observations to measurable traits",
          summary: "A short introduction to traits, sensors and the measurement workflow.",
          duration: "10 min · sample reading",
          objectives: ["Give examples of directly observed and estimated plant traits.", "Describe the main stages of a phenotyping workflow."],
          // HTML here is authored course content. Do not paste untrusted scripts.
          body: `<h2>What do we measure?</h2>
            <p>A phenotype is an observable characteristic of an organism in a particular environment. In crop research, examples include plant height, canopy cover and flowering time.</p>
            <p>High-throughput phenotyping uses repeatable acquisition and analysis methods to collect many such observations efficiently. Its value depends on measurement quality and experimental design, as well as the speed of acquisition.</p>
            <h2>From acquisition to interpretation</h2>
            <ol><li><strong>Define the trait:</strong> decide what biological characteristic matters.</li><li><strong>Acquire observations:</strong> use suitable sensors and record acquisition conditions.</li><li><strong>Process the data:</strong> calibrate, extract measurements and inspect errors.</li><li><strong>Interpret:</strong> check whether the measurement supports the intended biological conclusion.</li></ol>
            <aside class="teaching-note"><strong>Try it</strong><p>Choose plant height and canopy temperature. Which could you measure directly? What additional information would help interpret the temperature?</p></aside>
            <h2>Before moving on</h2><p>An image-derived indicator is not automatically a direct measurement of a biological trait. Explain how your chosen indicator relates to the trait and where that relationship may fail.</p>`,
          resources: [
            {title: "Sample reading notes", type: "HTML", description: "Open the printable notes; use your browser's Print → Save as PDF if needed.", url: "resources/sample-reading.html", download: false},
            {title: "Lecture slides", type: "PPTX", description: "Replace the empty URL in site-content.js with your shared Drive link.", url: "", download: false}
          ]
        },
        {
          id: "lu02",
          title: "Explore NDVI with a small dataset",
          summary: "Calculate a vegetation index and discuss what it can and cannot tell us.",
          duration: "15 min · sample activity",
          objectives: ["Calculate NDVI from red and near-infrared reflectance.", "Explain why NDVI alone does not establish crop health."],
          body: `<h2>A simple vegetation index</h2><p>The Normalized Difference Vegetation Index combines red and near-infrared reflectance:</p>
            <div class="formula">NDVI = (NIR − Red) / (NIR + Red)</div>
            <p>With consistent measurements, this index can help describe variation in vegetation. Soil background, canopy structure, acquisition conditions and saturation can affect its interpretation.</p>
            <h2>Practice with synthetic data</h2><p>Download the sample CSV below. Each row represents an invented plot observation; these values are supplied only to demonstrate the learning workflow.</p>
            <ol><li>Open the CSV in your preferred spreadsheet or analysis tool.</li><li>Calculate NDVI using the red_reflectance and nir_reflectance columns.</li><li>Order the plots by NDVI and compare their reflectance values.</li><li>Write one possible interpretation and two reasons you would need more evidence.</li></ol>
            <aside class="teaching-note"><strong>Worked example</strong><p>For Red = 0.10 and NIR = 0.50, NDVI = 0.40 / 0.60 ≈ 0.667. This value alone does not identify a disease or establish yield.</p></aside>
            <h2>Discussion</h2><p>Would a difference between two plots still be meaningful if they were measured on different days, with different sensors or under different illumination?</p>`,
          resources: [
            {title: "Synthetic plot reflectance dataset", type: "CSV", description: "12 invented observations · no real farm or personal data.", url: "resources/demo-reflectance.csv", download: true},
            {title: "Practical worksheet", type: "PDF", description: "Add your public Drive file link in site-content.js.", url: "", download: false}
          ]
        }
      ]
    },
    ...[2,3,4,5,6].map(number => ({
      id: `module-${number}`,
      title: `Curriculum module ${number}`,
      tag: "Structure preview",
      description: "The approved title, learning units and partner materials will be added here.",
      units: []
    }))
  ]
};
