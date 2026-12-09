#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

static js_value_t *
bare_app_kit_path_control_item_init(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 0;
  js_value_t *argv[0];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 0);

  js_value_t *result;

  @autoreleasepool {
    NSPathControlItem *handle = [[[NSPathControlItem alloc] init] autorelease];

    result = bare_foundation_bridge(env, registry, handle);
  }

  return result;
}

static js_value_t *
bare_app_kit_path_control_item_title(js_env_t *env, js_callback_info_t *info) {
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
    NSPathControlItem *path_control_item = (__bridge NSPathControlItem *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_string(env, path_control_item.title);
    } else {
      NSString *title;
      if (!bare_app_kit__read_string(env, argv[1], "title", &title)) return NULL;

      path_control_item.title = title;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_path_control_item_image(js_env_t *env, js_callback_info_t *info) {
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
    NSPathControlItem *path_control_item = (__bridge NSPathControlItem *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, path_control_item.image);
    } else {
      id image;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[1], "image", [NSImage class], &image)) return NULL;

      path_control_item.image = image;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_path_control_item_url(js_env_t *env, js_callback_info_t *info) {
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
    NSPathControlItem *path_control_item = (__bridge NSPathControlItem *) handle;

    result = bare_app_kit__from_url(env, path_control_item.URL);
  }

  return result;
}

static js_value_t *
bare_app_kit_path_control_item_attributed_title(js_env_t *env, js_callback_info_t *info) {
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
    NSPathControlItem *path_control_item = (__bridge NSPathControlItem *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, path_control_item.attributedTitle);
    } else {
      id attributed_title;
      if (!bare_app_kit__read_object(env, registry, argv[1], "attributedTitle", [NSAttributedString class], &attributed_title)) return NULL;

      path_control_item.attributedTitle = attributed_title;
    }
  }

  return result;
}
