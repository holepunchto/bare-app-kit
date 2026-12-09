#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

enum {
  bare_app_kit_search_field_event_change = 1 << 0,
  bare_app_kit_search_field_event_did_change = 1 << 1,
  bare_app_kit_search_field_event_did_begin_editing = 1 << 2,
  bare_app_kit_search_field_event_did_end_editing = 1 << 3,
  bare_app_kit_search_field_event_did_start_searching = 1 << 4,
  bare_app_kit_search_field_event_did_end_searching = 1 << 5,
};

@interface BareSearchField : NSSearchField <NSSearchFieldDelegate, BareEventTarget> {
@public
  js_env_t *env;
  js_ref_t *ctx;
  int32_t mask;
}

@end

@implementation BareSearchField

- (void)dealloc {
  int err;

  err = js_delete_reference(env, ctx);
  assert(err == 0);

  [super dealloc];
}

- (int32_t)eventMask {
  return mask;
}

- (void)setEventMask:(int32_t)value {
  mask = value;
}

- (void)onChange:(id)sender {
  if ((mask & bare_app_kit_search_field_event_change) == 0) return;

  bare_app_kit__emit(env, ctx, "_onchange");
}

- (void)controlTextDidChange:(NSNotification *)notification {
  if ((mask & bare_app_kit_search_field_event_did_change) == 0) return;

  bare_app_kit__emit(env, ctx, "_oninput");
}

- (void)controlTextDidBeginEditing:(NSNotification *)notification {
  if ((mask & bare_app_kit_search_field_event_did_begin_editing) == 0) return;

  bare_app_kit__emit(env, ctx, "_onbeginediting");
}

- (void)controlTextDidEndEditing:(NSNotification *)notification {
  if ((mask & bare_app_kit_search_field_event_did_end_editing) == 0) return;

  bare_app_kit__emit(env, ctx, "_onendediting");
}

- (void)searchFieldDidStartSearching:(NSSearchField *)sender {
  if ((mask & bare_app_kit_search_field_event_did_start_searching) == 0) return;

  bare_app_kit__emit(env, ctx, "_onstartsearching");
}

- (void)searchFieldDidEndSearching:(NSSearchField *)sender {
  if ((mask & bare_app_kit_search_field_event_did_end_searching) == 0) return;

  bare_app_kit__emit(env, ctx, "_onendsearching");
}

@end

static js_value_t *
bare_app_kit_search_field_init(js_env_t *env, js_callback_info_t *info) {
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
    BareSearchField *handle = [[[BareSearchField alloc]
      initWithFrame:NSMakeRect(x, y, width, height)] autorelease];

    result = bare_foundation_bridge(env, registry, handle);

    handle->env = env;

    // Weak, so the native object does not keep its own wrapper alive. Events
    // are dropped once the wrapper is collected.
    err = js_create_reference(env, argv[4], 0, &handle->ctx);
    assert(err == 0);

    [handle setTarget:handle];
    [handle setAction:@selector(onChange:)];
    [handle setDelegate:handle];
  }

  return result;
}

static js_value_t *
bare_app_kit_search_field_sends_search_string_immediately(js_env_t *env, js_callback_info_t *info) {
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
    NSSearchField *search_field = (__bridge NSSearchField *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, search_field.sendsSearchStringImmediately, &result);
      assert(err == 0);
    } else {
      bool sends_search_string_immediately;
      if (!bare_app_kit__read_bool(env, argv[1], "sends_search_string_immediately", &sends_search_string_immediately)) return NULL;

      search_field.sendsSearchStringImmediately = sends_search_string_immediately;
    }
  }

  return result;
}

static void
bare_app_kit_search_field_sends_search_string_immediately_typed(js_value_t *receiver, int32_t bare_tag, bool sends_search_string_immediately, js_typed_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;
  err = js_get_typed_callback_info(info, NULL, (void **) &registry);
  assert(err == 0);

  id bare_object = bare_foundation_object(registry, bare_tag);

  if (bare_object == nil) return;

  @autoreleasepool {
    NSSearchField *search_field = (NSSearchField *) bare_object;

    search_field.sendsSearchStringImmediately = sends_search_string_immediately;
  }
}

static js_value_t *
bare_app_kit_search_field_sends_whole_search_string(js_env_t *env, js_callback_info_t *info) {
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
    NSSearchField *search_field = (__bridge NSSearchField *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, search_field.sendsWholeSearchString, &result);
      assert(err == 0);
    } else {
      bool sends_whole_search_string;
      if (!bare_app_kit__read_bool(env, argv[1], "sends_whole_search_string", &sends_whole_search_string)) return NULL;

      search_field.sendsWholeSearchString = sends_whole_search_string;
    }
  }

  return result;
}

static void
bare_app_kit_search_field_sends_whole_search_string_typed(js_value_t *receiver, int32_t bare_tag, bool sends_whole_search_string, js_typed_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;
  err = js_get_typed_callback_info(info, NULL, (void **) &registry);
  assert(err == 0);

  id bare_object = bare_foundation_object(registry, bare_tag);

  if (bare_object == nil) return;

  @autoreleasepool {
    NSSearchField *search_field = (NSSearchField *) bare_object;

    search_field.sendsWholeSearchString = sends_whole_search_string;
  }
}

static js_value_t *
bare_app_kit_search_field_maximum_recents(js_env_t *env, js_callback_info_t *info) {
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
    NSSearchField *search_field = (__bridge NSSearchField *) handle;

    if (argc == 1) {
      err = js_create_int32(env, search_field.maximumRecents, &result);
      assert(err == 0);
    } else {
      int32_t maximum_recents;
      if (!bare_app_kit__read_int32(env, argv[1], "maximum_recents", &maximum_recents)) return NULL;

      search_field.maximumRecents = maximum_recents;
    }
  }

  return result;
}

static void
bare_app_kit_search_field_maximum_recents_typed(js_value_t *receiver, int32_t bare_tag, int32_t maximum_recents, js_typed_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;
  err = js_get_typed_callback_info(info, NULL, (void **) &registry);
  assert(err == 0);

  id bare_object = bare_foundation_object(registry, bare_tag);

  if (bare_object == nil) return;

  @autoreleasepool {
    NSSearchField *search_field = (NSSearchField *) bare_object;

    search_field.maximumRecents = maximum_recents;
  }
}

static js_value_t *
bare_app_kit_search_field_recents_autosave_name(js_env_t *env, js_callback_info_t *info) {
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
    NSSearchField *search_field = (__bridge NSSearchField *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_string(env, search_field.recentsAutosaveName);
    } else {
      NSString *recents_autosave_name;
      if (!bare_app_kit__read_nullable_string(env, argv[1], "recentsAutosaveName", &recents_autosave_name)) return NULL;

      search_field.recentsAutosaveName = recents_autosave_name;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_search_field_recent_searches(js_env_t *env, js_callback_info_t *info) {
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
    NSSearchField *search_field = (__bridge NSSearchField *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_strings(env, search_field.recentSearches);
    } else {
      NSArray<NSString *> *recent_searches;
      if (!bare_app_kit__read_strings(env, argv[1], "recentSearches", &recent_searches)) return NULL;

      search_field.recentSearches = recent_searches;
    }
  }

  return result;
}
