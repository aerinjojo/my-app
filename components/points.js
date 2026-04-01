
import React from 'react'

function getColor(selectedStation, station) {
    return station === selectedStation ? 'red' : 'steelblue'
}

function getRadius(selectedStation, station) {
    return station === selectedStation ? 10 : 5
}

function Points(props) {
    const {data, xScale, yScale, height, width, selectedStation, onMouseEnterStation, onMouseOutStation, setTooltipX, setTooltipY} = props;

    const handleMouseEnter = (station, event) => {
        onMouseEnterStation(station)
        setTooltipX(event.pageX)
        setTooltipY(event.pageY)
    }

    const handleMouseOut = () => {
        onMouseOutStation()
        setTooltipX(null)
        setTooltipY(null)
    }

    const selectedPoint = data?.find(d => d.station === selectedStation)

    //Note: 
    //the if(data){...} means when data is not null, the component will return the points; otherwise, it returns <g></g>
    //we use the if ... else ... in this place so that the code can work with the SSR in Next.js;
    if(data){
        return <g>
        {selectedStation && (
            <rect
                x={0}
                y={0}
                width={width}
                height={height}
                fill="yellow"
                opacity={0.35}
                pointerEvents="none"
            />
        )}
        {data.map((d, i) => (
            <circle
                key={`${d.station}-${i}`}
                cx={xScale(d.tripdurationS)}
                cy={yScale(d.tripdurationE)}
                r={getRadius(selectedStation, d.station)}
                fill={getColor(selectedStation, d.station)}
                onMouseEnter={(event) => handleMouseEnter(d.station, event)}
                onMouseOut={handleMouseOut}
            />
        ))}

        {selectedPoint && (
            <circle
                cx={xScale(selectedPoint.tripdurationS)}
                cy={yScale(selectedPoint.tripdurationE)}
                r={10}
                fill="red"
                pointerEvents="none"
            />
        )}
        </g>
    } else {
        return <g></g>
    }
}

export default Points