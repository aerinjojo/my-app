


function YAxis(props){
    const { yScale, height, axisLable } = props;
    if(yScale){
        const ticks = yScale.ticks ? yScale.ticks(6) : yScale.domain();

        return <g>
            <line x1={0} y1={0} x2={0} y2={height} stroke="black" />
            {ticks.map((t, i) => (
                <g key={`${t}-${i}`} transform={`translate(0, ${yScale(t)})`}>
                    <line x2={-6} stroke="black" />
                    <text x={-10} y={4} textAnchor="end" style={{ fontSize:'12px'}}>
                        {t}
                    </text>
                </g>
            ))}
   
            <text style={{ textAnchor:'middle', fontSize:'15px'}} transform={`translate(-45, ${height / 2})rotate(-90)`}>
                {axisLable}
            </text>
        </g>
    } else {
        return <g></g>
    }

}

export default YAxis