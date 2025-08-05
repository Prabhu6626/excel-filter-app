# Excel Data Filter & Analysis Tool

A powerful MERN-style web application built with Next.js that allows users to upload Excel files and perform advanced filtering and analysis with hierarchical data grouping.

## 🚀 Features

### Core Functionality
- **Excel File Upload**: Support for `.xlsx` and `.xls` files with drag-and-drop interface
- **Real-time Filtering**: Filter data by Category, Branch, Supplier, and Article Number
- **Hierarchical Grouping**: Automatically groups data by filter combinations and shows counts
- **Interactive Controls**: Select All, Clear All, and individual checkbox selections
- **Summary Statistics**: Real-time calculation of totals and aggregates
- **Responsive Design**: Optimized for desktop and mobile devices

### Filter Options
- **Category Filter**: Filter by product categories
- **Branch Filter**: Filter by branch locations
- **Supplier Filter**: Filter by supplier information
- **Article No Filter**: Filter by specific article numbers

### Data Display
- **Grouped Results**: Shows count of identical filter combinations
- **Financial Aggregation**: Displays Net Amount, Net Cost Value, and Net Quantity totals
- **Grand Totals**: Summary row with overall statistics
- **Clean Interface**: Easy-to-read tabular format with alternating row colors

## 🛠️ Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **UI Components**: Shadcn/ui, Radix UI, Tailwind CSS
- **Excel Processing**: SheetJS (xlsx library)
- **Icons**: Lucide React
- **Styling**: Tailwind CSS with custom components

## 📋 Prerequisites

- Node.js 18.0 or higher
- npm or yarn package manager
- Modern web browser with JavaScript enabled

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd excel-filter-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📊 Usage

### Getting Started
1. **Upload Excel File**: Click the file input or drag and drop your Excel file
2. **Wait for Processing**: The app will automatically process and load your data
3. **Apply Filters**: Use the sidebar filters to narrow down your data
4. **View Results**: See grouped results with counts and totals

### Filter Operations
- **Select All**: Includes all available options for that filter category
- **Clear All**: Removes all selections for that filter category
- **Individual Selection**: Check/uncheck specific items
- **Apply Filters**: Click to apply your filter selections
- **Reset All**: Clear all filters and return to original dataset

### Understanding Results
The results table shows:
- **Combination Key**: Category | Branch | Supplier | Article No
- **Count**: Number of identical combinations
- **Net Amount**: Sum of financial amounts
- **Net Cost Value**: Sum of cost values
- **Net Quantity**: Sum of quantities

## 📁 Project Structure

```
excel-filter-app/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main application component
├── components/
│   └── ui/                  # Shadcn/ui components
├── lib/
│   └── utils.ts             # Utility functions
├── package.json             # Dependencies and scripts
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## 🔧 Configuration

### Excel File Requirements
Your Excel file should contain the following columns:
- `Category Filter`: Product category information
- `Branch Filter`: Branch/location data
- `Supplier Filter`: Supplier information
- `ArticleNo`: Product article numbers
- `NetSlsQty`: Numeric quantity values
- `NetAmount`: Numeric amount values
- `NetSlsCostValue`: Numeric cost values

### Supported File Formats
- `.xlsx` (Excel 2007+)
- `.xls` (Excel 97-2003)

## 🎨 Customization

### Styling
The application uses Tailwind CSS for styling. You can customize:
- Colors in `tailwind.config.ts`
- Component styles in individual components
- Global styles in `app/globals.css`

### Adding New Filters
To add additional filter columns:
1. Update the `FilterState` interface in `page.tsx`
2. Add the new filter to the `uniqueValues` state
3. Create a new filter section in the sidebar
4. Update the `applyFilters` function

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- AWS Amplify
- Docker containers

## 🐛 Troubleshooting

### Common Issues

**File Upload Not Working**
- Ensure the file is a valid Excel format (.xlsx or .xls)
- Check file size (large files may take longer to process)
- Verify the file isn't corrupted

**Filters Not Applying**
- Click the "Apply Filters" button after making selections
- Ensure you have data loaded before applying filters
- Check browser console for any JavaScript errors

**Performance Issues**
- Large datasets (>10,000 rows) may cause slower performance
- Consider filtering data before upload if possible
- Close other browser tabs to free up memory

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Shadcn/ui](https://ui.shadcn.com/) - UI component library
- [SheetJS](https://sheetjs.com/) - Excel file processing
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Lucide React](https://lucide.dev/) - Icon library

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section above
2. Search existing GitHub issues
3. Create a new issue with detailed information
4. Include your browser version and error messages

## 🔄 Version History

- **v1.0.0** - Initial release with core filtering functionality
- Features: Excel upload, multi-column filtering, hierarchical grouping

---

**Made with ❤️ using Next.js and TypeScript**
```

This comprehensive README file provides:

1. **Clear Overview**: What the application does and its key features
2. **Technical Details**: Technology stack and requirements
3. **Installation Guide**: Step-by-step setup instructions
4. **Usage Instructions**: How to use all features effectively
5. **Project Structure**: File organization and architecture
6. **Configuration**: How to customize and extend the application
7. **Deployment Options**: Various hosting platforms
8. **Troubleshooting**: Common issues and solutions
9. **Contributing Guidelines**: How others can contribute
10. **Support Information**: Where to get help

The README is structured to help both end-users and developers understand and work with the application effectively.