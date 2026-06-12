export default function Progressbar({
    Name,
    level,
    progress,
    description,
}) {
    return (
        <article className="skill-card">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                <h3 className="h5 mb-0 name-text">{Name}</h3>
                <div className="d-flex align-items-center gap-2">
                    <span className="skill-level">{level}</span>
                    <span className="skill-percentage">{progress}%</span>
                </div>
            </div>
            <div
                className="skill-progress mb-3"
                role="progressbar"
                aria-label={`${Name}: ${progress} procent`}
                aria-valuenow={progress}
                aria-valuemin="0"
                aria-valuemax="100"
            >
                <div className="skill-progress-fill" style={{ "--skill-progress": `${progress}%` }}></div>
            </div>
            <p className="mb-0">{description}</p>
        </article>
    );
}
