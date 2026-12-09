#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

enum {
  bare_app_kit_collection_view_event_did_select_items = 1 << 0,
  bare_app_kit_collection_view_event_did_deselect_items = 1 << 1,
};

// Unlike the table and outline views, `NSCollectionView` has methods with the
// same selectors as its delegate protocol and forwards them to the delegate, so
// a collection view that is its own delegate recurses forever. The data source
// is a separate object that the view retains.
@interface BareCollectionViewSource : NSObject <NSCollectionViewDataSource, NSCollectionViewDelegate, BareEventTarget> {
@public
  bare_foundation_registry_t *registry;
  js_env_t *env;
  js_ref_t *ctx;
  int32_t mask;
}

@end

@interface BareCollectionView : NSCollectionView <BareEventTarget> {
@public
  BareCollectionViewSource *source;
}

@end

@implementation BareCollectionViewSource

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

- (NSInteger)numberOfSectionsInCollectionView:(NSCollectionView *)collectionView {
  int err;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  int32_t count = 0;

  js_value_t *result;
  int32_t value;
  if (bare_app_kit__answer(env, ctx, "_numberofsections", 0, NULL, &result) && bare_app_kit__answered(env, bare_app_kit__read_int32(env, result, "numberOfSections", &value))) {
    count = value;
  }

  err = js_close_handle_scope(env, scope);
  assert(err == 0);

  return count;
}

- (NSInteger)collectionView:(NSCollectionView *)collectionView numberOfItemsInSection:(NSInteger)section {
  int err;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  int32_t count = 0;

  js_value_t *argv[1];
  err = js_create_int32(env, (int32_t) section, &argv[0]);
  assert(err == 0);

  js_value_t *result;
  int32_t value;
  if (bare_app_kit__answer(env, ctx, "_numberofitemsinsection", 1, argv, &result) && bare_app_kit__answered(env, bare_app_kit__read_int32(env, result, "numberOfItemsInSection", &value))) {
    count = value;
  }

  err = js_close_handle_scope(env, scope);
  assert(err == 0);

  return count;
}

- (NSCollectionViewItem *)collectionView:(NSCollectionView *)collectionView itemForRepresentedObjectAtIndexPath:(NSIndexPath *)indexPath {
  int err;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  NSCollectionViewItem *item = nil;

  js_value_t *argv[1] = {bare_app_kit__from_index_path(env, indexPath)};

  js_value_t *result;
  id answer;
  if (bare_app_kit__answer(env, ctx, "_itemforrepresentedobjectatindexpath", 1, argv, &result) && bare_app_kit__answered(env, bare_app_kit__read_nullable_object(env, registry, result, "itemForRepresentedObjectAtIndexPath", [NSCollectionViewItem class], &answer))) {
    item = answer;
  }

  err = js_close_handle_scope(env, scope);
  assert(err == 0);

  // A nil item is a hard error inside AppKit, so fall back to an empty one.
  if (item == nil) item = [[[NSCollectionViewItem alloc] init] autorelease];

  return [[item retain] autorelease];
}

- (void)collectionView:(NSCollectionView *)collectionView didSelectItemsAtIndexPaths:(NSSet<NSIndexPath *> *)indexPaths {
  if ((mask & bare_app_kit_collection_view_event_did_select_items) == 0) return;

  bare_app_kit__emit_with(env, ctx, "_ondidselectitems", 1, ^(js_value_t *argv[]) {
    argv[0] = bare_app_kit__from_index_paths(env, indexPaths);
  });
}

- (void)collectionView:(NSCollectionView *)collectionView didDeselectItemsAtIndexPaths:(NSSet<NSIndexPath *> *)indexPaths {
  if ((mask & bare_app_kit_collection_view_event_did_deselect_items) == 0) return;

  bare_app_kit__emit_with(env, ctx, "_ondiddeselectitems", 1, ^(js_value_t *argv[]) {
    argv[0] = bare_app_kit__from_index_paths(env, indexPaths);
  });
}

@end

@implementation BareCollectionView

// The callbacks are on the source, so the mask is too.
- (int32_t)eventMask {
  return source.eventMask;
}

- (void)setEventMask:(int32_t)value {
  source.eventMask = value;
}

- (void)dealloc {
  [source release];

  [super dealloc];
}

@end

static js_value_t *
bare_app_kit_collection_view_init(js_env_t *env, js_callback_info_t *info) {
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
    BareCollectionView *handle = [[[BareCollectionView alloc]
      initWithFrame:NSMakeRect(x, y, width, height)] autorelease];

    BareCollectionViewSource *source = [[BareCollectionViewSource alloc] init];

    source->registry = registry;
    source->env = env;

    handle->source = source;

    result = bare_foundation_bridge(env, registry, handle);

    // Weak, so the native object does not keep its own wrapper alive. Events
    // are dropped once the wrapper is collected.
    err = js_create_reference(env, argv[4], 0, &source->ctx);
    assert(err == 0);

    [handle setDataSource:source];
    [handle setDelegate:source];
  }

  return result;
}

static js_value_t *
bare_app_kit_collection_view_number_of_sections(js_env_t *env, js_callback_info_t *info) {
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
    NSCollectionView *collection_view = (__bridge NSCollectionView *) handle;

    err = js_create_int32(env, (int32_t) collection_view.numberOfSections, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_collection_view_collection_view_layout(js_env_t *env, js_callback_info_t *info) {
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
    NSCollectionView *collection_view = (__bridge NSCollectionView *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, collection_view.collectionViewLayout);
    } else {
      id collection_view_layout;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[1], "collectionViewLayout", [NSCollectionViewLayout class], &collection_view_layout)) return NULL;

      collection_view.collectionViewLayout = collection_view_layout;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_collection_view_background_view(js_env_t *env, js_callback_info_t *info) {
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
    NSCollectionView *collection_view = (__bridge NSCollectionView *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, collection_view.backgroundView);
    } else {
      id background_view;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[1], "backgroundView", [NSView class], &background_view)) return NULL;

      collection_view.backgroundView = background_view;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_collection_view_selectable(js_env_t *env, js_callback_info_t *info) {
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
    NSCollectionView *collection_view = (__bridge NSCollectionView *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, collection_view.selectable, &result);
      assert(err == 0);
    } else {
      bool selectable;
      if (!bare_app_kit__read_bool(env, argv[1], "selectable", &selectable)) return NULL;

      collection_view.selectable = selectable;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_collection_view_allows_empty_selection(js_env_t *env, js_callback_info_t *info) {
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
    NSCollectionView *collection_view = (__bridge NSCollectionView *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, collection_view.allowsEmptySelection, &result);
      assert(err == 0);
    } else {
      bool allows_empty_selection;
      if (!bare_app_kit__read_bool(env, argv[1], "allows_empty_selection", &allows_empty_selection)) return NULL;

      collection_view.allowsEmptySelection = allows_empty_selection;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_collection_view_allows_multiple_selection(js_env_t *env, js_callback_info_t *info) {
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
    NSCollectionView *collection_view = (__bridge NSCollectionView *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, collection_view.allowsMultipleSelection, &result);
      assert(err == 0);
    } else {
      bool allows_multiple_selection;
      if (!bare_app_kit__read_bool(env, argv[1], "allows_multiple_selection", &allows_multiple_selection)) return NULL;

      collection_view.allowsMultipleSelection = allows_multiple_selection;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_collection_view_background_view_scrolls_with_content(js_env_t *env, js_callback_info_t *info) {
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
    NSCollectionView *collection_view = (__bridge NSCollectionView *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, collection_view.backgroundViewScrollsWithContent, &result);
      assert(err == 0);
    } else {
      bool background_view_scrolls_with_content;
      if (!bare_app_kit__read_bool(env, argv[1], "background_view_scrolls_with_content", &background_view_scrolls_with_content)) return NULL;

      collection_view.backgroundViewScrollsWithContent = background_view_scrolls_with_content;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_collection_view_selection_index_paths(js_env_t *env, js_callback_info_t *info) {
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
    NSCollectionView *collection_view = (__bridge NSCollectionView *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_index_paths(env, collection_view.selectionIndexPaths);
    } else {
      NSSet<NSIndexPath *> *paths;
      if (!bare_app_kit__read_index_paths(env, argv[1], "paths", &paths)) return NULL;

      collection_view.selectionIndexPaths = paths;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_collection_view_reload_data(js_env_t *env, js_callback_info_t *info) {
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
    NSCollectionView *collection_view = (__bridge NSCollectionView *) handle;

    [collection_view reloadData];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_collection_view_deselect_all(js_env_t *env, js_callback_info_t *info) {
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
    NSCollectionView *collection_view = (__bridge NSCollectionView *) handle;

    [collection_view deselectAll:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_collection_view_select_items_at_index_paths(js_env_t *env, js_callback_info_t *info) {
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

  int32_t position;
  if (!bare_app_kit__read_int32(env, argv[2], "scrollPosition", &position)) return NULL;

  @autoreleasepool {
    NSSet<NSIndexPath *> *paths;
    if (!bare_app_kit__read_index_paths(env, argv[1], "paths", &paths)) return NULL;

    NSCollectionView *collection_view = (__bridge NSCollectionView *) handle;

    [collection_view selectItemsAtIndexPaths:paths scrollPosition:position];
  }

  return result;
}

static js_value_t *
bare_app_kit_collection_view_scroll_to_items_at_index_paths(js_env_t *env, js_callback_info_t *info) {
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

  int32_t position;
  if (!bare_app_kit__read_int32(env, argv[2], "scrollPosition", &position)) return NULL;

  @autoreleasepool {
    NSSet<NSIndexPath *> *paths;
    if (!bare_app_kit__read_index_paths(env, argv[1], "paths", &paths)) return NULL;

    NSCollectionView *collection_view = (__bridge NSCollectionView *) handle;

    [collection_view scrollToItemsAtIndexPaths:paths scrollPosition:position];
  }

  return result;
}

static js_value_t *
bare_app_kit_collection_view_item_at_index_path(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSIndexPath *path;
    if (!bare_app_kit__read_index_path(env, argv[1], "path", &path)) return NULL;

    NSCollectionView *collection_view = (__bridge NSCollectionView *) handle;

    result = bare_foundation_bridge(env, registry, [collection_view itemAtIndexPath:path]);
  }

  return result;
}

static js_value_t *
bare_app_kit_collection_view_number_of_items_in_section(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  int32_t section;
  if (!bare_app_kit__read_int32(env, argv[1], "section", &section)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSCollectionView *collection_view = (__bridge NSCollectionView *) handle;

    err = js_create_int32(env, (int32_t) [collection_view numberOfItemsInSection:section], &result);
    assert(err == 0);
  }

  return result;
}
