import "./SectionTab.css";

/**
 * Renders the editor "file tab" + heading + subtext pattern
 * shared across every section of the page.
 */
export default function SectionTab({ fileName, title, subtitle }) {
  return (
    <div className="section-tab-block">
      <div className="file-tab">
        <span className="dot" />
        {fileName}
      </div>
      <div className="section-tab-body">
        <h2 className="section-heading">{title}</h2>
        {subtitle && <p className="section-sub">{subtitle}</p>}
      </div>
    </div>
  );
}
