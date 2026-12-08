import { ResponsiveRadar } from "@nivo/radar";
import { Attribute } from "../types";

interface RadarChartProps {
  attributes: Attribute[];
  size?: "sm" | "md" | "lg";
}

export const RadarChart = ({ attributes, size = "md" }: RadarChartProps) => {
  const chartData = attributes.map((attr) => ({
    attribute: attr.name,
    value: attr.level,
  }));

  const maxValue = Math.max(10, ...attributes.map((attr) => attr.level));

  const getDimensions = () => {
    switch (size) {
      case "sm":
        return { height: 180, marginTop: 32, marginRight: 52, marginBottom: 32, marginLeft: 52 };
      case "lg":
        return { height: 320, marginTop: 44, marginRight: 76, marginBottom: 44, marginLeft: 76 };
      case "md":
      default:
        return { height: 250, marginTop: 38, marginRight: 64, marginBottom: 38, marginLeft: 64 };
    }
  };

  const { height, marginTop, marginRight, marginBottom, marginLeft } = getDimensions();

  return (
    <div style={{ height }} className="w-full">
      <ResponsiveRadar
        data={chartData}
        keys={["value"]}
        indexBy="attribute"
        maxValue={maxValue}
        margin={{ top: marginTop, right: marginRight, bottom: marginBottom, left: marginLeft }}
        borderWidth={2}
        borderColor="#60A5FA"
        gridLabelOffset={14}
        dotSize={8}
        dotColor="#0F172A"
        dotBorderWidth={2}
        dotBorderColor="#60A5FA"
        enableDotLabel={false}
        colors={["#3B82F6"]}
        fillOpacity={0.32}
        blendMode="normal"
        motionConfig="gentle"
        gridShape="circular"
        gridLevels={5}
        gridLabel={(node) => {
          const matchedAttr = attributes.find((attr) => attr.name === node.id);
          return (
            <g transform={`translate(${node.x}, ${node.y})`}>
              <text
                textAnchor="middle"
                dominantBaseline="central"
                style={{
                  fontSize: size === "sm" ? 10 : 12,
                  fontWeight: 600,
                  fill: matchedAttr?.color || "#ffffff",
                }}
              >
                {node.id}
              </text>
            </g>
          );
        }}
        theme={{
          text: {
            fill: "#FFFFFF",
            fontSize: 12,
          },
          tooltip: {
            container: {
              background: "#18181b",
              color: "#fafafa",
              fontSize: 12,
              borderRadius: "6px",
              border: "1px solid rgba(255,255,255,0.12)",
            },
          },
          axis: {
            domain: {
              line: {
                stroke: "#777777",
                strokeWidth: 1,
              },
            },
          },
          grid: {
            line: {
              stroke: "#4b5563",
              strokeWidth: 1,
              strokeDasharray: "4 4",
            },
          },
        }}
      />
    </div>
  );
};

export default RadarChart;
