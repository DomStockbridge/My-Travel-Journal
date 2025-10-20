import React from "react"

export default function Entry(props) {

    const [expanded, setExpanded] = React.useState(false)
    const limit = 120;
    const isLong = props.text.length > limit;
    const displayText = expanded || !isLong ? props.text : props.text.substring(0, limit) + "...";

    return (
        <article>
            <div className="location-img-container">
                <img className="location-img" src={props.img.src} alt={props.img.alt} />
            </div>
            <div>
                <div className="first-line">
                    <p>📍</p>
                    <span className="first-line">{props.country}</span>
                    <a className="first-line" href={props.googleMapsLink} target="_blank">View on google maps</a>
                </div>
                
                <div>
                    <h1>{props.title}</h1>
                    <hr />
                    <h2>{props.dates}</h2>
                    <p>{displayText}</p>
                    {isLong && ( 
                        <button
                        onClick={() => setExpanded(!expanded)}
                        >
                        {expanded ? "Read Less" : "Read More"}
                        </button>
                    )}
                </div>
            </div>
        </article>
    )
}