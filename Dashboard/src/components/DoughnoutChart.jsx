// import React from 'react';
// import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
// import { Doughnut } from 'react-chartjs-2';

// ChartJS.register(ArcElement, Tooltip, Legend);



// export function DoughnutChart({data}) {
//   return <DoughnutChart data={data} />;
// }
import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { dividerClasses } from '@mui/material';

ChartJS.register(ArcElement, Tooltip, Legend);

export function DoughnutChart({ data }) {
return (
    
        <Doughnut data={data} />

 
);


}
