"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Upload, Filter, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import * as XLSX from "xlsx"

interface DataRow {
  XnMemoDate: string
  DepartmentShortName: string
  CategoryShortName: string
  "Category Filter": string
  BranchAlias: string
  "Branch Filter": string
  SupplierAlias: string
  "Supplier Filter": string
  SupplierName: string
  SupplierCity: string
  ArticleNo: string
  Para1Name: string
  Para2Name: string
  NetSlsQty: number
  NetAmount: number
  NetSlsCostValue: number
  [key: string]: any
}

interface FilterState {
  category: string[]
  branch: string[]
  supplier: string[]
  articleNo: string[]
}

interface GroupedData {
  key: string
  count: number
  netAmount: number
  netSlsCostValue: number
  netSlsQty: number
  children?: GroupedData[]
}

export default function ExcelFilterApp() {
  const [data, setData] = useState<DataRow[]>([])
  const [filteredData, setFilteredData] = useState<DataRow[]>([])
  const [groupedData, setGroupedData] = useState<GroupedData[]>([])
  const [filters, setFilters] = useState<FilterState>({
    category: [],
    branch: [],
    supplier: [],
    articleNo: [],
  })
  const [uniqueValues, setUniqueValues] = useState({
    category: [] as string[],
    branch: [] as string[],
    supplier: [] as string[],
    articleNo: [] as string[],
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsLoading(true)
    const reader = new FileReader()

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer)
        const workbook = XLSX.read(data, { type: "array" })
        const sheetName = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[sheetName]
        const jsonData = XLSX.utils.sheet_to_json(worksheet) as DataRow[]

        // Process and clean data
        const processedData = jsonData.map((row) => ({
          ...row,
          NetSlsQty: Number(row.NetSlsQty) || 0,
          NetAmount: Number(row.NetAmount) || 0,
          NetSlsCostValue: Number(row.NetSlsCostValue) || 0,
        }))

        setData(processedData)
        setFilteredData(processedData)

        // Extract unique values for filters
        const categories = [...new Set(processedData.map((row) => row["Category Filter"]).filter(Boolean))]
        const branches = [...new Set(processedData.map((row) => row["Branch Filter"]).filter(Boolean))]
        const suppliers = [...new Set(processedData.map((row) => row["Supplier Filter"]).filter(Boolean))]
        const articles = [...new Set(processedData.map((row) => row.ArticleNo).filter(Boolean))]

        setUniqueValues({
          category: categories.sort(),
          branch: branches.sort(),
          supplier: suppliers.sort(),
          articleNo: articles.sort(),
        })

        // Initial grouping
        groupData(processedData)
      } catch (error) {
        console.error("Error processing file:", error)
        alert("Error processing file. Please ensure it's a valid Excel file.")
      } finally {
        setIsLoading(false)
      }
    }

    reader.readAsArrayBuffer(file)
  }, [])

  const groupData = useCallback((dataToGroup: DataRow[]) => {
    const grouped: { [key: string]: DataRow[] } = {}

    dataToGroup.forEach((row) => {
      const key = `${row["Category Filter"] || "N/A"} | ${row["Branch Filter"] || "N/A"} | ${row["Supplier Filter"] || "N/A"} | ${row.ArticleNo || "N/A"}`
      if (!grouped[key]) {
        grouped[key] = []
      }
      grouped[key].push(row)
    })

    const result: GroupedData[] = Object.entries(grouped)
      .map(([key, rows]) => ({
        key,
        count: rows.length,
        netAmount: rows.reduce((sum, row) => sum + row.NetAmount, 0),
        netSlsCostValue: rows.reduce((sum, row) => sum + row.NetSlsCostValue, 0),
        netSlsQty: rows.reduce((sum, row) => sum + row.NetSlsQty, 0),
      }))
      .sort((a, b) => b.count - a.count)

    setGroupedData(result)
  }, [])

  const applyFilters = useCallback(() => {
    let filtered = data

    if (filters.category.length > 0) {
      filtered = filtered.filter((row) => filters.category.includes(row["Category Filter"]))
    }
    if (filters.branch.length > 0) {
      filtered = filtered.filter((row) => filters.branch.includes(row["Branch Filter"]))
    }
    if (filters.supplier.length > 0) {
      filtered = filtered.filter((row) => filters.supplier.includes(row["Supplier Filter"]))
    }
    if (filters.articleNo.length > 0) {
      filtered = filtered.filter((row) => filters.articleNo.includes(row.ArticleNo))
    }

    setFilteredData(filtered)
    groupData(filtered)
  }, [data, filters, groupData])

  const handleFilterChange = (filterType: keyof FilterState, value: string, checked: boolean) => {
    setFilters((prev) => {
      const newFilters = { ...prev }
      if (checked) {
        newFilters[filterType] = [...newFilters[filterType], value]
      } else {
        newFilters[filterType] = newFilters[filterType].filter((item) => item !== value)
      }
      return newFilters
    })
  }

  const handleSelectAll = (filterType: keyof FilterState) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: uniqueValues[filterType],
    }))
  }

  const handleClearAll = (filterType: keyof FilterState) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: [],
    }))
  }

  const resetAllFilters = () => {
    setFilters({
      category: [],
      branch: [],
      supplier: [],
      articleNo: [],
    })
    setFilteredData(data)
    groupData(data)
  }

  const totalNetAmount = groupedData.reduce((sum, item) => sum + item.netAmount, 0)
  const totalNetSlsCostValue = groupedData.reduce((sum, item) => sum + item.netSlsCostValue, 0)
  const totalNetSlsQty = groupedData.reduce((sum, item) => sum + item.netSlsQty, 0)

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-6 w-6" />
              Excel Data Filter & Analysis Tool
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={handleFileUpload}
                className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                disabled={isLoading}
              />
              {isLoading && <span className="text-sm text-gray-500">Processing file...</span>}
              {data.length > 0 && <span className="text-sm text-green-600">{data.length} records loaded</span>}
            </div>
          </CardContent>
        </Card>

        {data.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Filters Sidebar */}
            <Card className="lg:col-span-1">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Filters
                </CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={resetAllFilters}
                  className="flex items-center gap-1 bg-transparent"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                <Button onClick={applyFilters} className="w-full">
                  Apply Filters
                </Button>

                {/* Category Filter */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="font-semibold">Category Filter</Label>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" onClick={() => handleSelectAll("category")} className="text-xs">
                        All
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleClearAll("category")} className="text-xs">
                        None
                      </Button>
                    </div>
                  </div>
                  <div className="max-h-32 overflow-y-auto space-y-2">
                    {uniqueValues.category.map((value) => (
                      <div key={value} className="flex items-center space-x-2">
                        <Checkbox
                          id={`cat-${value}`}
                          checked={filters.category.includes(value)}
                          onCheckedChange={(checked) => handleFilterChange("category", value, checked as boolean)}
                        />
                        <Label htmlFor={`cat-${value}`} className="text-sm">
                          {value}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Branch Filter */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="font-semibold">Branch Filter</Label>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" onClick={() => handleSelectAll("branch")} className="text-xs">
                        All
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleClearAll("branch")} className="text-xs">
                        None
                      </Button>
                    </div>
                  </div>
                  <div className="max-h-32 overflow-y-auto space-y-2">
                    {uniqueValues.branch.map((value) => (
                      <div key={value} className="flex items-center space-x-2">
                        <Checkbox
                          id={`branch-${value}`}
                          checked={filters.branch.includes(value)}
                          onCheckedChange={(checked) => handleFilterChange("branch", value, checked as boolean)}
                        />
                        <Label htmlFor={`branch-${value}`} className="text-sm">
                          {value}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Supplier Filter */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="font-semibold">Supplier Filter</Label>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" onClick={() => handleSelectAll("supplier")} className="text-xs">
                        All
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleClearAll("supplier")} className="text-xs">
                        None
                      </Button>
                    </div>
                  </div>
                  <div className="max-h-32 overflow-y-auto space-y-2">
                    {uniqueValues.supplier.map((value) => (
                      <div key={value} className="flex items-center space-x-2">
                        <Checkbox
                          id={`sup-${value}`}
                          checked={filters.supplier.includes(value)}
                          onCheckedChange={(checked) => handleFilterChange("supplier", value, checked as boolean)}
                        />
                        <Label htmlFor={`sup-${value}`} className="text-sm">
                          {value}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Article No Filter */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="font-semibold">Article No</Label>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSelectAll("articleNo")}
                        className="text-xs"
                      >
                        All
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleClearAll("articleNo")} className="text-xs">
                        None
                      </Button>
                    </div>
                  </div>
                  <div className="max-h-32 overflow-y-auto space-y-2">
                    {uniqueValues.articleNo.slice(0, 20).map((value) => (
                      <div key={value} className="flex items-center space-x-2">
                        <Checkbox
                          id={`art-${value}`}
                          checked={filters.articleNo.includes(value)}
                          onCheckedChange={(checked) => handleFilterChange("articleNo", value, checked as boolean)}
                        />
                        <Label htmlFor={`art-${value}`} className="text-sm truncate">
                          {value}
                        </Label>
                      </div>
                    ))}
                    {uniqueValues.articleNo.length > 20 && (
                      <p className="text-xs text-gray-500">... and {uniqueValues.articleNo.length - 20} more</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-blue-600">{groupedData.length}</div>
                    <p className="text-sm text-gray-600">Unique Combinations</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-green-600">{totalNetAmount.toLocaleString()}</div>
                    <p className="text-sm text-gray-600">Total Net Amount</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-purple-600">{totalNetSlsQty}</div>
                    <p className="text-sm text-gray-600">Total Quantity</p>
                  </CardContent>
                </Card>
              </div>

              {/* Grouped Data Table */}
              <Card>
                <CardHeader>
                  <CardTitle>Filtered Results</CardTitle>
                  <p className="text-sm text-gray-600">
                    Showing {filteredData.length} records grouped by Category, Branch, Supplier, and Article No
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="border-b bg-gray-50">
                          <th className="text-left p-3 font-semibold">Category | Branch | Supplier | Article No</th>
                          <th className="text-right p-3 font-semibold">Count</th>
                          <th className="text-right p-3 font-semibold">Net Amount</th>
                          <th className="text-right p-3 font-semibold">Net Cost Value</th>
                          <th className="text-right p-3 font-semibold">Net Qty</th>
                        </tr>
                      </thead>
                      <tbody>
                        {groupedData.map((item, index) => (
                          <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                            <td className="p-3 font-mono text-sm">{item.key}</td>
                            <td className="p-3 text-right font-semibold text-blue-600">{item.count}</td>
                            <td className="p-3 text-right">{item.netAmount.toLocaleString()}</td>
                            <td className="p-3 text-right">{item.netSlsCostValue.toLocaleString()}</td>
                            <td className="p-3 text-right">{item.netSlsQty}</td>
                          </tr>
                        ))}
                        {groupedData.length === 0 && (
                          <tr>
                            <td colSpan={5} className="p-8 text-center text-gray-500">
                              No data matches the current filters
                            </td>
                          </tr>
                        )}
                      </tbody>
                      {groupedData.length > 0 && (
                        <tfoot className="border-t-2 bg-gray-100 font-semibold">
                          <tr>
                            <td className="p-3">Grand Total</td>
                            <td className="p-3 text-right text-blue-600">
                              {groupedData.reduce((sum, item) => sum + item.count, 0)}
                            </td>
                            <td className="p-3 text-right">{totalNetAmount.toLocaleString()}</td>
                            <td className="p-3 text-right">{totalNetSlsCostValue.toLocaleString()}</td>
                            <td className="p-3 text-right">{totalNetSlsQty}</td>
                          </tr>
                        </tfoot>
                      )}
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {data.length === 0 && !isLoading && (
          <Card>
            <CardContent className="p-12 text-center">
              <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">Upload Excel File to Get Started</h3>
              <p className="text-gray-500">
                Select an Excel file (.xlsx or .xls) containing your data to begin filtering and analysis.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
