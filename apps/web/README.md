```vue
<ThemeProvider>
    <Sidebar>
      <Header />
      <Statistic />
      <Heatmap />
      <MainNav />
      <User />
    </Sidebar>

    <Container>
      <Outlet />
    </Container>

    <SecondarySidebar>
      <Search />
      <Footer />
    </SecondarySidebar>
</ThemeProvider>
```

```
/nav
  |- nav-header.tsx
  |- nav-sidebar.tsx
  |- nav-group.tsx
  |- nav-group-item.tsx
  |- nav-footer.tsx
/statistic
  |- statistic-value.tsx
/heatmap
  |- heatmap.tsx
  |- heatmap-mini.tsx
/publish
/main
  |- main-title.tsx
  |- main-content.tsx
/memo
/repo
/article
/media
/link
/insight
/hashtag
/search
  |- search-input.tsx
  |- search-command.tsx
  |- search-command-item.tsx
/user
  |- user-login.tsx
  |- user-login-entry.tsx
/settings
  |- settings-color-mode.tsx
  |- settings-font-size.tsx
  |- settings-language.tsx
```
