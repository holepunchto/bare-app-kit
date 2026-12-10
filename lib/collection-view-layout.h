#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

static js_value_t *
bare_app_kit_collection_view_layout_invalidate_layout(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSCollectionViewLayout class], &handle) < 0) return NULL;

  @autoreleasepool {
    [(__bridge NSCollectionViewLayout *) handle invalidateLayout];
  }

  return NULL;
}
