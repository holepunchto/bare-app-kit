#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

enum {
  bare_app_kit_table_view_event_selection_did_change = 1 << 0,
  bare_app_kit_table_view_event_click = 1 << 1,
  bare_app_kit_table_view_event_double_click = 1 << 2,
};

// The table is its own data source and delegate, and asks its wrapper for the
// answers of the data source and delegate set in JavaScript.
@interface BareTableView : NSTableView <NSTableViewDataSource, NSTableViewDelegate, BareEventTarget> {
@public
  bare_foundation_registry_t *registry;
  js_env_t *env;
  js_ref_t *ctx;
  int32_t mask;
}

@end

@implementation BareTableView

- (int32_t)eventMask {
  return mask;
}

- (void)setEventMask:(int32_t)value {
  mask = value;
}

- (void)dealloc {
  int err;

  err = js_delete_reference(env, ctx);
  assert(err == 0);

  [super dealloc];
}

- (NSInteger)numberOfRowsInTableView:(NSTableView *)tableView {
  int err;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  int32_t rows = 0;

  js_value_t *result;
  int32_t value;
  if (bare_app_kit__answer(env, ctx, "_numberofrows", 0, NULL, &result) && bare_app_kit__answered(env, bare_app_kit__read_int32(env, result, "numberOfRows", &value))) {
    rows = value;
  }

  err = js_close_handle_scope(env, scope);
  assert(err == 0);

  return rows;
}

- (NSView *)tableView:(NSTableView *)tableView viewForTableColumn:(NSTableColumn *)column row:(NSInteger)row {
  int err;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  NSView *view = nil;

  js_value_t *argv[2];

  argv[0] = bare_foundation_bridge(env, registry, column);

  err = js_create_int32(env, (int32_t) row, &argv[1]);
  assert(err == 0);

  js_value_t *result;
  id answer;
  if (bare_app_kit__answer(env, ctx, "_viewfortablecolumn", 2, argv, &result) && bare_app_kit__answered(env, bare_app_kit__read_nullable_object(env, registry, result, "viewForTableColumn", [NSView class], &answer))) {
    view = answer;
  }

  err = js_close_handle_scope(env, scope);
  assert(err == 0);

  return [[view retain] autorelease];
}

- (void)tableViewSelectionDidChange:(NSNotification *)notification {
  if (mask & bare_app_kit_table_view_event_selection_did_change) bare_app_kit__emit(env, ctx, "_onselectionchange");
}

- (void)onClick:(id)sender {
  if (mask & bare_app_kit_table_view_event_click) bare_app_kit__emit(env, ctx, "_onclick");
}

- (void)onDoubleClick:(id)sender {
  if (mask & bare_app_kit_table_view_event_double_click) bare_app_kit__emit(env, ctx, "_ondoubleclick");
}

@end

static js_value_t *
bare_app_kit_table_view_init(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 5;
  js_value_t *argv[5];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 5);

  double x;
  if (!bare_app_kit__read_double(env, argv[0], "x", &x)) return NULL;

  double y;
  if (!bare_app_kit__read_double(env, argv[1], "y", &y)) return NULL;

  double width;
  if (!bare_app_kit__read_double(env, argv[2], "width", &width)) return NULL;

  double height;
  if (!bare_app_kit__read_double(env, argv[3], "height", &height)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    BareTableView *handle = [[[BareTableView alloc]
      initWithFrame:NSMakeRect(x, y, width, height)] autorelease];

    result = bare_foundation_bridge(env, registry, handle);

    handle->registry = registry;
    handle->env = env;

    // Weak, so the native object does not keep its own wrapper alive. Events
    // are dropped once the wrapper is collected.
    err = js_create_reference(env, argv[4], 0, &handle->ctx);
    assert(err == 0);

    [handle setDataSource:handle];
    [handle setDelegate:handle];

    [handle setTarget:handle];
    [handle setAction:@selector(onClick:)];
    [handle setDoubleAction:@selector(onDoubleClick:)];
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_number_of_rows(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    err = js_create_int32(env, (int32_t) table_view.numberOfRows, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_row_height(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    if (argc == 1) {
      err = js_create_double(env, table_view.rowHeight, &result);
      assert(err == 0);
    } else {
      double row_height;
      if (!bare_app_kit__read_double(env, argv[1], "row_height", &row_height)) return NULL;

      table_view.rowHeight = row_height;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_intercell_spacing(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_size(env, table_view.intercellSpacing);
    } else {
      double width;
      if (!bare_app_kit__read_double(env, argv[1], "width", &width)) return NULL;

      double height;
      if (!bare_app_kit__read_double(env, argv[2], "height", &height)) return NULL;

      table_view.intercellSpacing = NSMakeSize(width, height);
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_uses_alternating_row_background_colors(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, table_view.usesAlternatingRowBackgroundColors, &result);
      assert(err == 0);
    } else {
      bool uses_alternating_row_background_colors;
      if (!bare_app_kit__read_bool(env, argv[1], "uses_alternating_row_background_colors", &uses_alternating_row_background_colors)) return NULL;

      table_view.usesAlternatingRowBackgroundColors = uses_alternating_row_background_colors;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_uses_automatic_row_heights(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, table_view.usesAutomaticRowHeights, &result);
      assert(err == 0);
    } else {
      bool uses_automatic_row_heights;
      if (!bare_app_kit__read_bool(env, argv[1], "uses_automatic_row_heights", &uses_automatic_row_heights)) return NULL;

      table_view.usesAutomaticRowHeights = uses_automatic_row_heights;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_allows_multiple_selection(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, table_view.allowsMultipleSelection, &result);
      assert(err == 0);
    } else {
      bool allows_multiple_selection;
      if (!bare_app_kit__read_bool(env, argv[1], "allows_multiple_selection", &allows_multiple_selection)) return NULL;

      table_view.allowsMultipleSelection = allows_multiple_selection;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_allows_empty_selection(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, table_view.allowsEmptySelection, &result);
      assert(err == 0);
    } else {
      bool allows_empty_selection;
      if (!bare_app_kit__read_bool(env, argv[1], "allows_empty_selection", &allows_empty_selection)) return NULL;

      table_view.allowsEmptySelection = allows_empty_selection;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_allows_column_reordering(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, table_view.allowsColumnReordering, &result);
      assert(err == 0);
    } else {
      bool allows_column_reordering;
      if (!bare_app_kit__read_bool(env, argv[1], "allows_column_reordering", &allows_column_reordering)) return NULL;

      table_view.allowsColumnReordering = allows_column_reordering;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_allows_column_resizing(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, table_view.allowsColumnResizing, &result);
      assert(err == 0);
    } else {
      bool allows_column_resizing;
      if (!bare_app_kit__read_bool(env, argv[1], "allows_column_resizing", &allows_column_resizing)) return NULL;

      table_view.allowsColumnResizing = allows_column_resizing;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_allows_column_selection(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, table_view.allowsColumnSelection, &result);
      assert(err == 0);
    } else {
      bool allows_column_selection;
      if (!bare_app_kit__read_bool(env, argv[1], "allows_column_selection", &allows_column_selection)) return NULL;

      table_view.allowsColumnSelection = allows_column_selection;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_style(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    if (argc == 1) {
      err = js_create_int32(env, table_view.style, &result);
      assert(err == 0);
    } else {
      int32_t style;
      if (!bare_app_kit__read_int32(env, argv[1], "style", &style)) return NULL;

      table_view.style = style;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_grid_style_mask(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    if (argc == 1) {
      err = js_create_int32(env, table_view.gridStyleMask, &result);
      assert(err == 0);
    } else {
      int32_t grid_style_mask;
      if (!bare_app_kit__read_int32(env, argv[1], "grid_style_mask", &grid_style_mask)) return NULL;

      table_view.gridStyleMask = grid_style_mask;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_row_size_style(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    if (argc == 1) {
      err = js_create_int32(env, table_view.rowSizeStyle, &result);
      assert(err == 0);
    } else {
      int32_t row_size_style;
      if (!bare_app_kit__read_int32(env, argv[1], "row_size_style", &row_size_style)) return NULL;

      table_view.rowSizeStyle = row_size_style;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_column_autoresizing_style(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    if (argc == 1) {
      err = js_create_int32(env, table_view.columnAutoresizingStyle, &result);
      assert(err == 0);
    } else {
      int32_t column_autoresizing_style;
      if (!bare_app_kit__read_int32(env, argv[1], "column_autoresizing_style", &column_autoresizing_style)) return NULL;

      table_view.columnAutoresizingStyle = column_autoresizing_style;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_background_color(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, table_view.backgroundColor);
    } else {
      id background_color;
      if (!bare_app_kit__read_object(env, registry, argv[1], "backgroundColor", [NSColor class], &background_color)) return NULL;

      table_view.backgroundColor = background_color;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_grid_color(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, table_view.gridColor);
    } else {
      id grid_color;
      if (!bare_app_kit__read_object(env, registry, argv[1], "gridColor", [NSColor class], &grid_color)) return NULL;

      table_view.gridColor = grid_color;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_header_view(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, table_view.headerView);
    } else {
      id header_view;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[1], "headerView", [NSTableHeaderView class], &header_view)) return NULL;

      table_view.headerView = header_view;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_number_of_columns(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    err = js_create_int32(env, table_view.numberOfColumns, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_selected_row(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    result = bare_app_kit__from_index(env, table_view.selectedRow);
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_selected_column(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    result = bare_app_kit__from_index(env, table_view.selectedColumn);
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_clicked_row(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    result = bare_app_kit__from_index(env, table_view.clickedRow);
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_clicked_column(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    result = bare_app_kit__from_index(env, table_view.clickedColumn);
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_number_of_selected_rows(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    err = js_create_int32(env, table_view.numberOfSelectedRows, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_reload_data(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    [table_view reloadData];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_table_view_add_table_column(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  void *column_handle;
  if (bare_foundation_read_type(env, registry, argv[1], "column", [NSTableColumn class], &column_handle) < 0) return NULL;

  NSTableColumn *column = (__bridge NSTableColumn *) column_handle;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    [table_view addTableColumn:column];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_table_view_remove_table_column(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  void *column_handle;
  if (bare_foundation_read_type(env, registry, argv[1], "column", [NSTableColumn class], &column_handle) < 0) return NULL;

  NSTableColumn *column = (__bridge NSTableColumn *) column_handle;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    [table_view removeTableColumn:column];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_table_view_move_column(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  int32_t column;
  if (!bare_app_kit__read_int32(env, argv[1], "column", &column)) return NULL;

  int32_t index;
  if (!bare_app_kit__read_int32(env, argv[2], "index", &index)) return NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    [table_view moveColumn:column toColumn:index];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_table_view_select_row_indexes(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  bool extend;
  if (!bare_app_kit__read_bool(env, argv[2], "byExtendingSelection", &extend)) return NULL;

  @autoreleasepool {
    NSIndexSet *indexes;
    if (!bare_app_kit__read_index_set(env, argv[1], "indexes", &indexes)) return NULL;

    NSTableView *table_view = (__bridge NSTableView *) handle;

    [table_view selectRowIndexes:indexes byExtendingSelection:extend];
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_deselect_row(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  int32_t row;
  if (!bare_app_kit__read_int32(env, argv[1], "row", &row)) return NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    [table_view deselectRow:row];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_table_view_deselect_all(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    [table_view deselectAll:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_table_view_select_all(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    [table_view selectAll:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_table_view_is_row_selected(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  int32_t row;
  if (!bare_app_kit__read_int32(env, argv[1], "row", &row)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    err = js_get_boolean(env, [table_view isRowSelected:row], &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_scroll_row_to_visible(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  int32_t row;
  if (!bare_app_kit__read_int32(env, argv[1], "row", &row)) return NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    [table_view scrollRowToVisible:row];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_table_view_reload_data_for_row_indexes(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSIndexSet *rows;
    if (!bare_app_kit__read_index_set(env, argv[1], "rows", &rows)) return NULL;

    NSIndexSet *columns;
    if (!bare_app_kit__read_index_set(env, argv[2], "columns", &columns)) return NULL;

    NSTableView *table_view = (__bridge NSTableView *) handle;

    [table_view reloadDataForRowIndexes:rows columnIndexes:columns];
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_size_to_fit(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    [table_view sizeToFit];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_table_view_size_last_column_to_fit(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    [table_view sizeLastColumnToFit];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_table_view_columns(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    result = bare_app_kit__from_objects(env, registry, table_view.tableColumns);
  }

  return result;
}

static js_value_t *
bare_app_kit_table_view_selected_row_indexes(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSTableView *table_view = (__bridge NSTableView *) handle;

    result = bare_app_kit__from_index_set(env, table_view.selectedRowIndexes);
  }

  return result;
}
