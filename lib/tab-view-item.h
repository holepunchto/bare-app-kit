#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

static js_value_t *
bare_app_kit_tab_view_item_init(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 0;
  js_value_t *argv[0];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 0);

  js_value_t *result;

  @autoreleasepool {
    NSTabViewItem *handle = [[[NSTabViewItem alloc] initWithIdentifier:nil] autorelease];

    result = bare_foundation_bridge(env, registry, handle);
  }

  return result;
}

static js_value_t *
bare_app_kit_tab_view_item_label(js_env_t *env, js_callback_info_t *info) {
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
    NSTabViewItem *tab_view_item = (__bridge NSTabViewItem *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_string(env, tab_view_item.label);
    } else {
      NSString *label;
      if (!bare_app_kit__read_string(env, argv[1], "label", &label)) return NULL;

      tab_view_item.label = label;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_tab_view_item_tool_tip(js_env_t *env, js_callback_info_t *info) {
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
    NSTabViewItem *tab_view_item = (__bridge NSTabViewItem *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_string(env, tab_view_item.toolTip);
    } else {
      NSString *tool_tip;
      if (!bare_app_kit__read_nullable_string(env, argv[1], "toolTip", &tool_tip)) return NULL;

      tab_view_item.toolTip = tool_tip;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_tab_view_item_view(js_env_t *env, js_callback_info_t *info) {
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
    NSTabViewItem *tab_view_item = (__bridge NSTabViewItem *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, tab_view_item.view);
    } else {
      id view;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[1], "view", [NSView class], &view)) return NULL;

      tab_view_item.view = view;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_tab_view_item_image(js_env_t *env, js_callback_info_t *info) {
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
    NSTabViewItem *tab_view_item = (__bridge NSTabViewItem *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, tab_view_item.image);
    } else {
      id image;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[1], "image", [NSImage class], &image)) return NULL;

      tab_view_item.image = image;
    }
  }

  return result;
}
