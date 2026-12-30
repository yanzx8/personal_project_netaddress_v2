import { useEffect, useRef } from 'react'
import * as echarts from 'echarts/core'
import { BarChart, LineChart } from 'echarts/charts'
import { GridComponent, LegendComponent, TooltipComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { CHART_PALETTE, CHART_THEME } from '../charts/theme.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import './EChart.css'

echarts.use([BarChart, LineChart, GridComponent, TooltipComponent, LegendComponent, CanvasRenderer])

function hasChartData(spec) {
  return Array.isArray(spec.x) && spec.x.length > 0 && Array.isArray(spec.series) && spec.series.length > 0
}

function buildOption(spec, reducedMotion) {
  const yUnit = spec.yUnit || ''
  const series = spec.series.map((item, index) => {
    const color = CHART_PALETTE[index % CHART_PALETTE.length]
    if (spec.type === 'bar') {
      return {
        name: item.name,
        type: 'bar',
        data: item.data,
        barMaxWidth: 36,
        itemStyle: { color },
      }
    }
    return {
      name: item.name,
      type: 'line',
      data: item.data,
      symbol: 'circle',
      symbolSize: 6,
      lineStyle: { width: 2, color },
      itemStyle: { color },
    }
  })

  const axisLabel = {
    color: CHART_THEME.muted,
    fontFamily: CHART_THEME.fontSans,
    fontSize: CHART_THEME.fontSize,
  }

  return {
    animation: !reducedMotion,
    color: CHART_PALETTE,
    textStyle: { fontFamily: CHART_THEME.fontSans, color: CHART_THEME.text },
    grid: {
      left: 4,
      right: 12,
      top: series.length > 1 ? 44 : 16,
      bottom: 4,
      containLabel: true,
    },
    legend:
      series.length > 1
        ? {
            top: 0,
            left: 0,
            icon: 'rect',
            itemWidth: 10,
            itemHeight: 10,
            itemGap: 16,
            textStyle: {
              color: CHART_THEME.muted,
              fontFamily: CHART_THEME.fontSans,
              fontSize: CHART_THEME.fontSize,
            },
          }
        : { show: false },
    tooltip: {
      trigger: 'axis',
      confine: true,
      ...CHART_THEME.tooltip,
      axisPointer: {
        type: spec.type === 'bar' ? 'shadow' : 'line',
        lineStyle: { color: CHART_THEME.line },
        shadowStyle: { color: CHART_THEME.shadow },
      },
      valueFormatter: (value) =>
        value === undefined || value === null ? '' : `${value}${yUnit ? ` ${yUnit}` : ''}`,
    },
    xAxis: {
      type: 'category',
      data: spec.x,
      axisLine: { lineStyle: { color: CHART_THEME.line } },
      axisTick: { show: false },
      axisLabel: { ...axisLabel, hideOverlap: true },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: CHART_THEME.line } },
      axisLabel: {
        ...axisLabel,
        formatter: (value) => (yUnit ? `${value} ${yUnit}` : `${value}`),
      },
    },
    series,
  }
}

export default function EChart({ spec, height = '320px' }) {
  const canvasRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const ok = hasChartData(spec)
  const ariaLabel = spec.note ? `${spec.title}，${spec.note}` : spec.title || ''

  useEffect(() => {
    if (!ok || !canvasRef.current) return
    const chart = echarts.init(canvasRef.current)
    chart.setOption(buildOption(spec, reducedMotion), { notMerge: true })
    const observer = new ResizeObserver(() => chart.resize())
    observer.observe(canvasRef.current)
    return () => {
      observer.disconnect()
      chart.dispose()
    }
  }, [spec, ok, reducedMotion])

  return (
    <div className="echart" style={{ height }} role="img" aria-label={ariaLabel}>
      {ok ? <div ref={canvasRef} className="echart-canvas" /> : <p className="echart-empty">暂无图表数据</p>}
    </div>
  )
}
