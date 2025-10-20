function Values() {
  const values = [
    {
      text: "I challenge patterns that don't serve progress. Collaboration, creativity, and courage help me move the work forward.",
      image: "/images/value1.jpg",
      layout: "row1-left"
    },
    {
      text: "I stand out by thinking differently, not to compete but to elevate the people and ideas around me.",
      image: "/images/value2.jpg",
      layout: "row1-center"
    },
    {
      text: "I find strength at the intersection of insight and imagination where data meets human understanding.",
      image: "/images/value3.jpg",
      layout: "row1-right"
    },
    {
      text: "I leave my mark through authenticity. Every project carries a piece of me.",
      image: "/images/value4.jpg",
      layout: "row2-left"
    },
    {
      text: "I build with consistency and intention, because that's how lasting work gets done.",
      image: "/images/value5.jpg",
      layout: "row2-right"
    }
  ]

  return (
    <section id="values" className="values-section">
      <div className="container">
        <h2 className="section-title">Values</h2>
      </div>
      
      <div className="values-grid-custom">
        {/* Row 1 */}
        <div className="value-box value-image-box row1-left">
          <img 
            src={values[0].image} 
            alt="Value 1"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.parentElement.innerHTML = '<div class="image-placeholder-value"><p>Value 1</p></div>'
            }}
          />
        </div>
        <div className="value-box value-text-box row1-center-text1">
          <p>{values[0].text}</p>
        </div>
        <div className="value-box value-text-box row1-center-text2">
          <p>{values[1].text}</p>
        </div>
        <div className="value-box value-image-box row1-right">
          <img 
            src={values[1].image} 
            alt="Value 2"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.parentElement.innerHTML = '<div class="image-placeholder-value"><p>Value 2</p></div>'
            }}
          />
        </div>
        
        {/* Row 2 */}
        <div className="value-box value-text-box row2-left">
          <p>{values[2].text}</p>
        </div>
        <div className="value-box value-image-box row2-center1">
          <img 
            src={values[2].image} 
            alt="Value 3"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.parentElement.innerHTML = '<div class="image-placeholder-value"><p>Value 3</p></div>'
            }}
          />
        </div>
        <div className="value-box value-image-box row2-center2">
          <img 
            src={values[3].image} 
            alt="Value 4"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.parentElement.innerHTML = '<div class="image-placeholder-value"><p>Value 4</p></div>'
            }}
          />
        </div>
        <div className="value-box value-text-box row2-right">
          <p>{values[3].text}</p>
        </div>
        
        {/* Row 3 - Single centered text */}
        <div className="value-box value-text-box row3-center">
          <p>{values[4].text}</p>
        </div>
      </div>
    </section>
  )
}

export default Values
