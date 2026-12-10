#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

enum {
  bare_app_kit_outline_view_event_selection_did_change = 1 << 0,
  bare_app_kit_outline_view_event_item_did_expand = 1 << 1,
  bare_app_kit_outline_view_event_item_did_collapse = 1 << 2,
  bare_app_kit_outline_view_event_click = 1 << 3,
  bare_app_kit_outline_view_event_double_click = 1 << 4,
};

// An outline view's data source is based on items, not indexes, so the tree is
// pulled: every question depends on the item asked about. Items cross as
// integer ids that the JavaScript side assigns, wrapped here in `NSNumber` so
// `NSOutlineView` can hash and compare them. The root is -1.
#define BARE_APP_KIT_OUTLINE_VIEW_ROOT (-1)

@interface BareOutlineView : NSOutlineView <NSOutlineViewDataSource, NSOutlineViewDelegate, BareEventTarget> {
@public
  bare_foundation_registry_t *registry;
  js_env_t *env;
  js_ref_t *ctx;
  int32_t mask;
}

@end

@implementation BareOutlineView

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

- (int32_t)idForItem:(id)item {
  return item == nil ? BARE_APP_KIT_OUTLINE_VIEW_ROOT : (int32_t) [item intValue];
}

- (NSInteger)outlineView:(NSOutlineView *)outlineView numberOfChildrenOfItem:(id)item {
  int err;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  int32_t count = 0;

  js_value_t *argv[1];
  err = js_create_int32(env, [self idForItem:item], &argv[0]);
  assert(err == 0);

  js_value_t *result;
  int32_t value;
  if (bare_app_kit__answer(env, ctx, "_numberofchildrenofitem", 1, argv, &result) && bare_app_kit__answered(env, bare_app_kit__read_int32(env, result, "numberOfChildrenOfItem", &value))) {
    count = value;
  }

  err = js_close_handle_scope(env, scope);
  assert(err == 0);

  return count;
}

- (id)outlineView:(NSOutlineView *)outlineView child:(NSInteger)index ofItem:(id)item {
  int err;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  int32_t id_ = BARE_APP_KIT_OUTLINE_VIEW_ROOT;

  js_value_t *argv[2];

  err = js_create_int32(env, (int32_t) index, &argv[0]);
  assert(err == 0);

  err = js_create_int32(env, [self idForItem:item], &argv[1]);
  assert(err == 0);

  js_value_t *result;
  int32_t value;
  if (bare_app_kit__answer(env, ctx, "_child", 2, argv, &result) && bare_app_kit__answered(env, bare_app_kit__read_int32(env, result, "child", &value))) {
    id_ = value;
  }

  err = js_close_handle_scope(env, scope);
  assert(err == 0);

  return @(id_);
}

- (BOOL)outlineView:(NSOutlineView *)outlineView isItemExpandable:(id)item {
  int err;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  bool expandable = false;

  js_value_t *argv[1];
  err = js_create_int32(env, [self idForItem:item], &argv[0]);
  assert(err == 0);

  js_value_t *result;
  bool value;
  if (bare_app_kit__answer(env, ctx, "_isitemexpandable", 1, argv, &result) && bare_app_kit__answered(env, bare_app_kit__read_bool(env, result, "isItemExpandable", &value))) {
    expandable = value;
  }

  err = js_close_handle_scope(env, scope);
  assert(err == 0);

  return expandable;
}

- (NSView *)outlineView:(NSOutlineView *)outlineView viewForTableColumn:(NSTableColumn *)column item:(id)item {
  int err;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  NSView *view = nil;

  js_value_t *argv[2];

  argv[0] = bare_foundation_bridge(env, registry, column);

  err = js_create_int32(env, [self idForItem:item], &argv[1]);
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

- (void)outlineViewSelectionDidChange:(NSNotification *)notification {
  if (mask & bare_app_kit_outline_view_event_selection_did_change) bare_app_kit__emit(env, ctx, "_onselectionchange");
}

- (void)outlineViewItemDidExpand:(NSNotification *)notification {
  if (mask & bare_app_kit_outline_view_event_item_did_expand) bare_app_kit__emit(env, ctx, "_onitemdidexpand");
}

- (void)outlineViewItemDidCollapse:(NSNotification *)notification {
  if (mask & bare_app_kit_outline_view_event_item_did_collapse) bare_app_kit__emit(env, ctx, "_onitemdidcollapse");
}

- (void)onClick:(id)sender {
  if (mask & bare_app_kit_outline_view_event_click) bare_app_kit__emit(env, ctx, "_onclick");
}

- (void)onDoubleClick:(id)sender {
  if (mask & bare_app_kit_outline_view_event_double_click) bare_app_kit__emit(env, ctx, "_ondoubleclick");
}

@end

static js_value_t *
bare_app_kit_outline_view_init(js_env_t *env, js_callback_info_t *info) {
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
    BareOutlineView *handle = [[[BareOutlineView alloc]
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
bare_app_kit_outline_view_indentation_per_level(js_env_t *env, js_callback_info_t *info) {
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
    NSOutlineView *outline_view = (__bridge NSOutlineView *) handle;

    if (argc == 1) {
      err = js_create_double(env, outline_view.indentationPerLevel, &result);
      assert(err == 0);
    } else {
      double indentation_per_level;
      if (!bare_app_kit__read_double(env, argv[1], "indentation_per_level", &indentation_per_level)) return NULL;

      outline_view.indentationPerLevel = indentation_per_level;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_outline_view_indentation_marker_follows_cell(js_env_t *env, js_callback_info_t *info) {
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
    NSOutlineView *outline_view = (__bridge NSOutlineView *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, outline_view.indentationMarkerFollowsCell, &result);
      assert(err == 0);
    } else {
      bool indentation_marker_follows_cell;
      if (!bare_app_kit__read_bool(env, argv[1], "indentation_marker_follows_cell", &indentation_marker_follows_cell)) return NULL;

      outline_view.indentationMarkerFollowsCell = indentation_marker_follows_cell;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_outline_view_autoresizes_outline_column(js_env_t *env, js_callback_info_t *info) {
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
    NSOutlineView *outline_view = (__bridge NSOutlineView *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, outline_view.autoresizesOutlineColumn, &result);
      assert(err == 0);
    } else {
      bool autoresizes_outline_column;
      if (!bare_app_kit__read_bool(env, argv[1], "autoresizes_outline_column", &autoresizes_outline_column)) return NULL;

      outline_view.autoresizesOutlineColumn = autoresizes_outline_column;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_outline_view_autosave_expanded_items(js_env_t *env, js_callback_info_t *info) {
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
    NSOutlineView *outline_view = (__bridge NSOutlineView *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, outline_view.autosaveExpandedItems, &result);
      assert(err == 0);
    } else {
      bool autosave_expanded_items;
      if (!bare_app_kit__read_bool(env, argv[1], "autosave_expanded_items", &autosave_expanded_items)) return NULL;

      outline_view.autosaveExpandedItems = autosave_expanded_items;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_outline_view_strongly_references_items(js_env_t *env, js_callback_info_t *info) {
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
    NSOutlineView *outline_view = (__bridge NSOutlineView *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, outline_view.stronglyReferencesItems, &result);
      assert(err == 0);
    } else {
      bool strongly_references_items;
      if (!bare_app_kit__read_bool(env, argv[1], "strongly_references_items", &strongly_references_items)) return NULL;

      outline_view.stronglyReferencesItems = strongly_references_items;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_outline_view_outline_table_column(js_env_t *env, js_callback_info_t *info) {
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
    NSOutlineView *outline_view = (__bridge NSOutlineView *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, outline_view.outlineTableColumn);
    } else {
      id outline_table_column;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[1], "outlineTableColumn", [NSTableColumn class], &outline_table_column)) return NULL;

      outline_view.outlineTableColumn = outline_table_column;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_outline_view_expand_item(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  int32_t item;
  if (!bare_app_kit__read_int32(env, argv[1], "item", &item)) return NULL;

  bool children;
  if (!bare_app_kit__read_bool(env, argv[2], "children", &children)) return NULL;

  @autoreleasepool {
    NSOutlineView *outline_view = (__bridge NSOutlineView *) handle;

    [outline_view expandItem:(item < 0 ? nil : @(item)) expandChildren:children];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_outline_view_collapse_item(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  int32_t item;
  if (!bare_app_kit__read_int32(env, argv[1], "item", &item)) return NULL;

  bool children;
  if (!bare_app_kit__read_bool(env, argv[2], "children", &children)) return NULL;

  @autoreleasepool {
    NSOutlineView *outline_view = (__bridge NSOutlineView *) handle;

    [outline_view collapseItem:(item < 0 ? nil : @(item)) collapseChildren:children];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_outline_view_is_item_expanded(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  int32_t item;
  if (!bare_app_kit__read_int32(env, argv[1], "item", &item)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSOutlineView *outline_view = (__bridge NSOutlineView *) handle;

    err = js_get_boolean(env, [outline_view isItemExpanded:(item < 0 ? nil : @(item))], &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_outline_view_reload_item(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  int32_t item;
  if (!bare_app_kit__read_int32(env, argv[1], "item", &item)) return NULL;

  bool children;
  if (!bare_app_kit__read_bool(env, argv[2], "children", &children)) return NULL;

  @autoreleasepool {
    NSOutlineView *outline_view = (__bridge NSOutlineView *) handle;

    [outline_view reloadItem:(item < 0 ? nil : @(item)) reloadChildren:children];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_outline_view_level_for_item(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  int32_t item;
  if (!bare_app_kit__read_int32(env, argv[1], "item", &item)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSOutlineView *outline_view = (__bridge NSOutlineView *) handle;

    err = js_create_int32(env, (int32_t) [outline_view levelForItem:(item < 0 ? nil : @(item))], &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_outline_view_row_for_item(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  int32_t item;
  if (!bare_app_kit__read_int32(env, argv[1], "item", &item)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSOutlineView *outline_view = (__bridge NSOutlineView *) handle;

    result = bare_app_kit__from_index(env, [outline_view rowForItem:(item < 0 ? nil : @(item))]);
  }

  return result;
}

static js_value_t *
bare_app_kit_outline_view_item_at_row(js_env_t *env, js_callback_info_t *info) {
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
    NSOutlineView *outline_view = (__bridge NSOutlineView *) handle;

    err = js_create_int32(env, (int32_t) [[outline_view itemAtRow:row] intValue], &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_outline_view_parent_for_item(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  int32_t item;
  if (!bare_app_kit__read_int32(env, argv[1], "item", &item)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSOutlineView *outline_view = (__bridge NSOutlineView *) handle;

    err = js_create_int32(env, [outline_view parentForItem:(item < 0 ? nil : @(item))] == nil ? -1 : (int32_t) [[outline_view parentForItem:(item < 0 ? nil : @(item))] intValue], &result);
    assert(err == 0);
  }

  return result;
}
