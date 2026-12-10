#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

static js_value_t *
bare_app_kit_tracking_separator_toolbar_item_init(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  js_value_t *result;

  @autoreleasepool {
    NSString *identifier;
    if (!bare_app_kit__read_string(env, argv[0], "identifier", &identifier)) return NULL;

    NSTrackingSeparatorToolbarItem *handle = [[[NSTrackingSeparatorToolbarItem alloc] initWithItemIdentifier:identifier] autorelease];

    result = bare_foundation_bridge(env, registry, handle);
  }

  return result;
}

static js_value_t *
bare_app_kit_tracking_separator_toolbar_item_with_identifier(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  int32_t divider_index;
  if (!bare_app_kit__read_int32(env, argv[2], "dividerIndex", &divider_index)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSString *identifier;
    if (!bare_app_kit__read_string(env, argv[0], "identifier", &identifier)) return NULL;

    void *split_view_handle;
    if (bare_foundation_read_type(env, registry, argv[1], "splitView", [NSSplitView class], &split_view_handle) < 0) return NULL;

    NSSplitView *split_view = (__bridge NSSplitView *) split_view_handle;

    NSTrackingSeparatorToolbarItem *handle = [NSTrackingSeparatorToolbarItem trackingSeparatorToolbarItemWithIdentifier:identifier splitView:split_view dividerIndex:divider_index];

    result = bare_foundation_bridge(env, registry, handle);
  }

  return result;
}

static js_value_t *
bare_app_kit_tracking_separator_toolbar_item_split_view(js_env_t *env, js_callback_info_t *info) {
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
    NSTrackingSeparatorToolbarItem *item = (__bridge NSTrackingSeparatorToolbarItem *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, item.splitView);
    } else {
      id split_view;
      if (!bare_app_kit__read_object(env, registry, argv[1], "splitView", [NSSplitView class], &split_view)) return NULL;

      item.splitView = split_view;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_tracking_separator_toolbar_item_divider_index(js_env_t *env, js_callback_info_t *info) {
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

  NSTrackingSeparatorToolbarItem *item = (__bridge NSTrackingSeparatorToolbarItem *) handle;

  if (argc == 1) {
    err = js_create_int64(env, item.dividerIndex, &result);
    assert(err == 0);
  } else {
    int32_t divider_index;
    if (!bare_app_kit__read_int32(env, argv[1], "dividerIndex", &divider_index)) return NULL;

    item.dividerIndex = divider_index;
  }

  return result;
}
