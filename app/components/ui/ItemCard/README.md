# ItemCard Component

Universal component for displaying cards with icon, title and description.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | string | - | Card title |
| `description` | string | - | Card description |
| `iconSrc` | string | - | Path to icon |
| `iconAlign` | "center" \| "left" | "center" | Icon alignment |
| `iconSize` | number | 50 | Icon size in pixels |

## Usage Examples

### Centered icon (default)
```jsx
<ItemCard
  iconSrc="/icon.png"
  title="Title"
  description="Card description"
  iconAlign="center"
/>
```

### Left icon
```jsx
<ItemCard
  iconSrc="/icon.png"
  title="Title"
  description="Card description"
  iconAlign="left"
/>
```

### Custom icon size
```jsx
<ItemCard
  iconSrc="/icon.png"
  title="Title"
  description="Card description"
  iconSize={80}
/>
```

## Use Cases

Component is suitable for:
- Process steps
- Product features
- Statistics
- Information blocks
- Any cards with icons


