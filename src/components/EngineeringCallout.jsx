import { forwardRef } from "react";

const EngineeringCallout = forwardRef(function EngineeringCallout(_, ref) {
  return (
    <div className="callout" ref={ref} aria-hidden="true">
      <svg className="callout__svg">
        <circle className="callout__pulse" r="14" />
        <circle className="callout__dot" r="4" />
        <polyline className="callout__line" />
      </svg>
      <div className="callout__label" />
    </div>
  );
});

export default EngineeringCallout;
