import { LightningElement, api } from 'lwc';
import chartJs from '@salesforce/resourceUrl/chartJs';
import { loadScript } from 'lightning/platformResourceLoader';

export default class ChartsInLwc extends LightningElement {
    isChartJsInitialized
    chart
    _chartLabels
    _chartData


    @api type
    @api chartHeading

    @api
    get chartData(){
        return this._chartData || []
    }

    set chartData(value){
        this._chartData = value ? [...value] : []
        if(this.isChartJsInitialized){
            this.updateChart()
        } else {
            console.log("Chart not initialized yet, waiting for Initialization");
        }
    }

    @api
    get chartLabels(){
        return this._chartLabels || []

    }

    set chartLabels(value){
        this._chartLabels = value ? [...value] : []
        if(this.isChartJsInitialized){
            this.updateChart()
        }
    }

    renderedCallback(){
        if(this.isChartJsInitialized){
            return;
        }
        loadScript(this, chartJs+'/chartJs/Chart.js').then(()=>{
            this.isChartJsInitialized = true
            if(this._chartData && this._chartData.length > 0){
                this.loadCharts()
            }
        }).catch(error=>{
            console.error(error)
        })
    }

    loadCharts(){
            window.Chart.platform.disableCSSInjection = true
            const chartContainer = this.template.querySelector('.chart')
            chartContainer.innerHTML = ''
            const canvas = document.createElement('canvas')
            chartContainer.appendChild(canvas)
            const ctx = canvas.getContext('2d')
            this.chart = new window.Chart(ctx, this.config())
    }

    updateChart(){
            if(this.chart){
                this.chart.data.labels = this._chartLabels
                this.chart.data.datasets[0].data = this._chartData
                this.chart.update()
            } else {
                this.loadCharts()
            }
    }

    config(){
        return {
            type: this.type,
            data: {
                labels: this._chartLabels,
                datasets: [{
                    label: this.chartHeading,
                    data: this._chartData,
                    backgroundColor: [
                        'rgba(255, 99, 132, 0.8)',
                        'rgba(54, 162, 235, 0.8)',
                        'rgba(255, 206, 86, 0.8)',
                        'rgba(75, 192, 192, 0.8)',
                        'rgba(153, 102, 255, 0.8)',
                        'rgba(255, 159, 64, 0.8)',
                        'rgba(30, 204, 148, 0.8)',
                        'rgba(130, 204, 148, 0.8)'
                        
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                legend: {
                    position: 'right'
                },
                animation: {
                    animateScale: true,
                    animateRotate: true
                }
            }
        }
    }
}