#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

// Defined by the runtime. See `lib/runtime.m`. The delegate belongs to the
// runtime, so it asks the application for its answers through these, which are
// set while the application has one to give.
extern NSApplicationTerminateReply (*bare_native_should_terminate)(void);
extern BOOL (*bare_native_should_terminate_after_last_window_closed)(void);

static js_env_t *bare_app_kit__application_env = NULL;
static js_ref_t *bare_app_kit__application_ctx = NULL;

static NSApplicationTerminateReply
bare_app_kit__application_should_terminate(void) {
  int err;

  js_env_t *env = bare_app_kit__application_env;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  NSApplicationTerminateReply reply = NSTerminateNow;

  js_value_t *result;
  int32_t value;

  if (bare_app_kit__answer(env, bare_app_kit__application_ctx, "_shouldterminate", 0, NULL, &result) && bare_app_kit__answered(env, bare_app_kit__read_int32(env, result, "shouldTerminate", &value))) {
    reply = value;
  }

  err = js_close_handle_scope(env, scope);
  assert(err == 0);

  return reply;
}

static BOOL
bare_app_kit__application_should_terminate_after_last_window_closed(void) {
  int err;

  js_env_t *env = bare_app_kit__application_env;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  bool terminate = false;

  js_value_t *result;
  bool value;

  if (bare_app_kit__answer(env, bare_app_kit__application_ctx, "_shouldterminateafterlastwindowclosed", 0, NULL, &result) && bare_app_kit__answered(env, bare_app_kit__read_bool(env, result, "shouldTerminateAfterLastWindowClosed", &value))) {
    terminate = value;
  }

  err = js_close_handle_scope(env, scope);
  assert(err == 0);

  return terminate;
}

// The application is passed along with whether it has an answer, so that the
// runtime can call it.
static bool
bare_app_kit__application_answers(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  err = js_get_callback_info(env, info, &argc, argv, NULL, NULL);
  assert(err == 0);

  assert(argc == 2);

  if (bare_app_kit__application_ctx == NULL) {
    err = js_create_reference(env, argv[0], 1, &bare_app_kit__application_ctx);
    assert(err == 0);

    bare_app_kit__application_env = env;
  }

  bool answers;
  if (!bare_app_kit__read_bool(env, argv[1], "answers", &answers)) return NULL;

  return answers;
}

static js_value_t *
bare_app_kit_application_should_terminate(js_env_t *env, js_callback_info_t *info) {
  bool answers = bare_app_kit__application_answers(env, info);

  bare_native_should_terminate = answers ? bare_app_kit__application_should_terminate : NULL;

  return NULL;
}

static js_value_t *
bare_app_kit_application_should_terminate_after_last_window_closed(js_env_t *env, js_callback_info_t *info) {
  bool answers = bare_app_kit__application_answers(env, info);

  bare_native_should_terminate_after_last_window_closed = answers ? bare_app_kit__application_should_terminate_after_last_window_closed : NULL;

  return NULL;
}

static js_value_t *
bare_app_kit_application_reply_to_application_should_terminate(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  err = js_get_callback_info(env, info, &argc, argv, NULL, NULL);
  assert(err == 0);

  assert(argc == 1);

  bool terminate;
  if (!bare_app_kit__read_bool(env, argv[0], "should_terminate", &terminate)) return NULL;

  @autoreleasepool {
    [[NSApplication sharedApplication] replyToApplicationShouldTerminate:terminate];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_application_main_menu(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 0 || argc == 1);

  js_value_t *result = NULL;

  @autoreleasepool {
    NSApplication *application = [NSApplication sharedApplication];

    if (argc == 0) {
      result = bare_foundation_bridge(env, registry, application.mainMenu);
    } else {
      id main_menu;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[0], "mainMenu", [NSMenu class], &main_menu)) return NULL;

      application.mainMenu = main_menu;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_application_activate(js_env_t *env, js_callback_info_t *info) {
  int err;

  if (@available(macOS 14, *)) {
    @autoreleasepool {
      [[NSApplication sharedApplication] activate];
    }
  } else {
    err = js_throw_error(env, NULL, "activate requires macOS 14");
    assert(err == 0);
  }

  return NULL;
}

static js_value_t *
bare_app_kit_application_activate_ignoring_other_apps(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  err = js_get_callback_info(env, info, &argc, argv, NULL, NULL);
  assert(err == 0);

  assert(argc == 1);

  bool flag;
  if (!bare_app_kit__read_bool(env, argv[0], "flag", &flag)) return NULL;

  @autoreleasepool {
    [[NSApplication sharedApplication] activateIgnoringOtherApps:flag];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_application_activation_policy(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  err = js_get_callback_info(env, info, &argc, argv, NULL, NULL);
  assert(err == 0);

  assert(argc == 0 || argc == 1);

  js_value_t *result = NULL;

  @autoreleasepool {
    if (argc == 0) {
      err = js_create_int32(env, [NSApplication sharedApplication].activationPolicy, &result);
      assert(err == 0);
    } else {
      int32_t activation_policy;
      if (!bare_app_kit__read_int32(env, argv[0], "activationPolicy", &activation_policy)) return NULL;

      err = js_get_boolean(env, [[NSApplication sharedApplication] setActivationPolicy:activation_policy], &result);
      assert(err == 0);
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_application_presentation_options(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  err = js_get_callback_info(env, info, &argc, argv, NULL, NULL);
  assert(err == 0);

  assert(argc == 0 || argc == 1);

  js_value_t *result = NULL;

  @autoreleasepool {
    if (argc == 0) {
      err = js_create_int32(env, [NSApplication sharedApplication].presentationOptions, &result);
      assert(err == 0);
    } else {
      int32_t presentation_options;
      if (!bare_app_kit__read_int32(env, argv[0], "presentation_options", &presentation_options)) return NULL;

      [NSApplication sharedApplication].presentationOptions = presentation_options;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_application_application_icon_image(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 0 || argc == 1);

  js_value_t *result = NULL;

  @autoreleasepool {
    if (argc == 0) {
      result = bare_foundation_bridge(env, registry, [NSApplication sharedApplication].applicationIconImage);
    } else {
      id application_icon_image;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[0], "applicationIconImage", [NSImage class], &application_icon_image)) return NULL;

      [NSApplication sharedApplication].applicationIconImage = application_icon_image;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_application_running(js_env_t *env, js_callback_info_t *info) {
  int err;

  js_value_t *result;

  @autoreleasepool {
    err = js_get_boolean(env, [NSApplication sharedApplication].running, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_application_active(js_env_t *env, js_callback_info_t *info) {
  int err;

  js_value_t *result;

  @autoreleasepool {
    err = js_get_boolean(env, [NSApplication sharedApplication].active, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_application_hidden(js_env_t *env, js_callback_info_t *info) {
  int err;

  js_value_t *result;

  @autoreleasepool {
    err = js_get_boolean(env, [NSApplication sharedApplication].hidden, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_application_main_window(js_env_t *env, js_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, NULL, NULL, NULL, (void **) &registry);
  assert(err == 0);

  js_value_t *result;

  @autoreleasepool {
    result = bare_foundation_bridge(env, registry, [NSApplication sharedApplication].mainWindow);
  }

  return result;
}

static js_value_t *
bare_app_kit_application_key_window(js_env_t *env, js_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, NULL, NULL, NULL, (void **) &registry);
  assert(err == 0);

  js_value_t *result;

  @autoreleasepool {
    result = bare_foundation_bridge(env, registry, [NSApplication sharedApplication].keyWindow);
  }

  return result;
}

static js_value_t *
bare_app_kit_application_windows_menu(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 0 || argc == 1);

  js_value_t *result = NULL;

  @autoreleasepool {
    if (argc == 0) {
      result = bare_foundation_bridge(env, registry, [NSApplication sharedApplication].windowsMenu);
    } else {
      id windows_menu;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[0], "windowsMenu", [NSMenu class], &windows_menu)) return NULL;

      [NSApplication sharedApplication].windowsMenu = windows_menu;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_application_services_menu(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 0 || argc == 1);

  js_value_t *result = NULL;

  @autoreleasepool {
    if (argc == 0) {
      result = bare_foundation_bridge(env, registry, [NSApplication sharedApplication].servicesMenu);
    } else {
      id services_menu;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[0], "servicesMenu", [NSMenu class], &services_menu)) return NULL;

      [NSApplication sharedApplication].servicesMenu = services_menu;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_application_help_menu(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 0 || argc == 1);

  js_value_t *result = NULL;

  @autoreleasepool {
    if (argc == 0) {
      result = bare_foundation_bridge(env, registry, [NSApplication sharedApplication].helpMenu);
    } else {
      id help_menu;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[0], "helpMenu", [NSMenu class], &help_menu)) return NULL;

      [NSApplication sharedApplication].helpMenu = help_menu;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_application_effective_appearance(js_env_t *env, js_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, NULL, NULL, NULL, (void **) &registry);
  assert(err == 0);

  js_value_t *result;

  @autoreleasepool {
    result = bare_foundation_bridge(env, registry, [NSApplication sharedApplication].effectiveAppearance);
  }

  return result;
}

static js_value_t *
bare_app_kit_application_appearance(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 0 || argc == 1);

  js_value_t *result = NULL;

  @autoreleasepool {
    if (argc == 0) {
      result = bare_foundation_bridge(env, registry, [NSApplication sharedApplication].appearance);
    } else {
      id appearance;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[0], "appearance", [NSAppearance class], &appearance)) return NULL;

      [NSApplication sharedApplication].appearance = appearance;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_application_hide(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  err = js_get_callback_info(env, info, &argc, argv, NULL, NULL);
  assert(err == 0);

  assert(argc == 0);

  @autoreleasepool {
    [[NSApplication sharedApplication] hide:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_application_unhide(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  err = js_get_callback_info(env, info, &argc, argv, NULL, NULL);
  assert(err == 0);

  assert(argc == 0);

  @autoreleasepool {
    [[NSApplication sharedApplication] unhide:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_application_unhide_all_applications(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  err = js_get_callback_info(env, info, &argc, argv, NULL, NULL);
  assert(err == 0);

  assert(argc == 0);

  @autoreleasepool {
    [[NSApplication sharedApplication] unhideAllApplications:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_application_terminate(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  err = js_get_callback_info(env, info, &argc, argv, NULL, NULL);
  assert(err == 0);

  assert(argc == 0);

  @autoreleasepool {
    [[NSApplication sharedApplication] terminate:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_application_arrange_in_front(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  err = js_get_callback_info(env, info, &argc, argv, NULL, NULL);
  assert(err == 0);

  assert(argc == 0);

  @autoreleasepool {
    [[NSApplication sharedApplication] arrangeInFront:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_application_request_user_attention(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  err = js_get_callback_info(env, info, &argc, argv, NULL, NULL);
  assert(err == 0);

  assert(argc == 1);

  int32_t type;
  if (!bare_app_kit__read_int32(env, argv[0], "type", &type)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    err = js_create_int32(env, (int32_t) [[NSApplication sharedApplication] requestUserAttention:type], &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_application_cancel_user_attention_request(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  err = js_get_callback_info(env, info, &argc, argv, NULL, NULL);
  assert(err == 0);

  assert(argc == 1);

  int32_t request;
  if (!bare_app_kit__read_int32(env, argv[0], "request", &request)) return NULL;

  @autoreleasepool {
    [[NSApplication sharedApplication] cancelUserAttentionRequest:request];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_application_windows(js_env_t *env, js_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, NULL, NULL, NULL, (void **) &registry);
  assert(err == 0);

  js_value_t *result;

  @autoreleasepool {
    result = bare_app_kit__from_objects(env, registry, [NSApplication sharedApplication].windows);
  }

  return result;
}

static js_value_t *
bare_app_kit_application_post_event(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *event_handle;
  if (bare_foundation_read_type(env, registry, argv[0], "event", [NSEvent class], &event_handle) < 0) return NULL;

  NSEvent *event = (__bridge NSEvent *) event_handle;

  bool at_start;
  if (!bare_app_kit__read_bool(env, argv[1], "atStart", &at_start)) return NULL;

  @autoreleasepool {
    [[NSApplication sharedApplication] postEvent:event atStart:at_start];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_application_next_event_matching_mask(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 4;
  js_value_t *argv[4];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 4);

  int64_t mask;
  if (!bare_app_kit__read_int64(env, argv[0], "mask", &mask)) return NULL;

  js_value_type_t type;
  err = js_typeof(env, argv[1], &type);
  assert(err == 0);

  double until = 0;

  if (type != js_null) {
    if (!bare_app_kit__read_double(env, argv[1], "until", &until)) return NULL;
  }

  bool dequeue;
  if (!bare_app_kit__read_bool(env, argv[3], "dequeue", &dequeue)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSDate *date = type == js_null ? [NSDate distantPast] : [NSDate dateWithTimeIntervalSince1970:until / 1000];

    NSRunLoopMode mode;
    if (!bare_app_kit__read_string(env, argv[2], "mode", &mode)) return NULL;

    NSEvent *event = [[NSApplication sharedApplication] nextEventMatchingMask:(NSEventMask) mask untilDate:date inMode:mode dequeue:dequeue];

    if (event == nil) {
      err = js_get_null(env, &result);
      assert(err == 0);
    } else {
      result = bare_foundation_bridge(env, registry, event);
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_application_set_activation_policy(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  err = js_get_callback_info(env, info, &argc, argv, NULL, NULL);
  assert(err == 0);

  assert(argc == 1);

  int32_t policy;
  if (!bare_app_kit__read_int32(env, argv[0], "policy", &policy)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    err = js_get_boolean(env, [[NSApplication sharedApplication] setActivationPolicy:policy], &result);
    assert(err == 0);
  }

  return result;
}
