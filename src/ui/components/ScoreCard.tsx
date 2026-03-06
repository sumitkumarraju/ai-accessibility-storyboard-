import React from "react";

interface Properties {
    score: number;
}

export const ScoreCard: React.FC<Properties> = ({ score }) => {
    return <div>Score: {score}</div>;
};
